// Run after npm run build: npm run test:auth-smoke
// All provider requests use a fake loopback auth server. No real account/email is created.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
const email='developer@example.test', initial='fixture-password-123', updated='fixture-password-updated';
const user={id:'10000000-0000-4000-8000-000000000001',aud:'authenticated',role:'authenticated',email,created_at:new Date().toISOString(),app_metadata:{provider:'email'},user_metadata:{display_name:'Fixture Developer'},email_confirmed_at:new Date().toISOString()};
const b64=(v)=>Buffer.from(JSON.stringify(v)).toString('base64url');
const jwt=`${b64({alg:'HS256',typ:'JWT'})}.${b64({sub:user.id,exp:Math.floor(Date.now()/1000)+3600,aud:'authenticated',role:'authenticated',email})}.fixture_signature`;
const session={access_token:jwt,refresh_token:'fixture-refresh',token_type:'bearer',expires_in:3600,user};
let registered=false, confirmed=false, password=initial, requests=[];
const fake=createServer(async(req,res)=>{
 const {pathname,searchParams}=new URL(req.url,'http://127.0.0.1');
 const chunks=[];for await(const b of req)chunks.push(b);const body=chunks.length?JSON.parse(Buffer.concat(chunks).toString()):{};
 requests.push([req.method,pathname]);
 function json(status,value){res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(value));}
 if(pathname.endsWith('/signup') && req.method==='POST') {assert.equal(body.email,email);assert.equal(body.password,initial);registered=true;return json(200,{...user,email_confirmed_at:null});}
 if(pathname.endsWith('/verify')) {if(!registered || !['email','recovery'].includes(body.type) || body.token_hash!=='a'.repeat(64)) return json(400,{code:'otp_expired',message:'expired'});confirmed=true;return json(200,session);}
 if(pathname.endsWith('/token') && searchParams.get('grant_type')==='password') {if(!confirmed || body.email!==email || body.password!==password)return json(400,{code:'invalid_credentials',message:'invalid'});return json(200,session);}
 if(pathname.endsWith('/user') && req.headers.authorization===`Bearer ${jwt}`) {if(req.method==='PUT'){password=body.password;}return json(200,user);}
 if(pathname.endsWith('/logout'))return json(200,{});
 if(pathname.endsWith('/recover')||pathname.endsWith('/resend'))return json(200,{});
 return json(401,{code:'bad_jwt',message:'not authorized'});
});
fake.listen(0,'127.0.0.1');await once(fake,'listening');
const port=process.env.BUILD_SMOKE_PORT||'34181',base=`http://127.0.0.1:${port}`;
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',port],{env:{...process.env, BUILD_ORIGIN:base,NEXT_PUBLIC_SUPABASE_URL:`http://127.0.0.1:${fake.address().port}`,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_fixture'},stdio:['ignore','pipe','pipe']});
let log='';child.stdout.on('data',b=>log+=b);child.stderr.on('data',b=>log+=b);
const jar=new Map();let lastSetCookies=[];
async function request(path,opts={},useJar=true){const response=await fetch(new URL(path,base),{...opts,redirect:'manual',headers:{...opts.headers,...(useJar?{cookie:[...jar].map(([k,v])=>`${k}=${v}`).join('; ')}:{})}});if(useJar){lastSetCookies=response.headers.getSetCookie();for(const cookie of lastSetCookies){const [pair]=cookie.split(';');const i=pair.indexOf('=');if(i>=0){const name=pair.slice(0,i),val=pair.slice(i+1);if(!val||/max-age=0(?:;|$)/i.test(cookie))jar.delete(name);else jar.set(name,val);}}}return response;}
async function page(path,useJar=true){const res=await request(path,{},useJar);assert.equal(res.status,200,`${path}: ${res.status}`);return res.text();}
async function submit(path,fields,formIndex=0){const html=await page(path);const ids=[...html.matchAll(/name="(\$ACTION_ID_[^"]+)"/g)];assert.ok(ids[formIndex],`no action found at ${path}`);const form=new FormData();form.set(ids[formIndex][1],'');for(const [k,v] of Object.entries(fields))form.set(k,v);const res=await request(path,{method:'POST',body:form,headers:{origin:base}});assert.equal(res.status,303,`submit ${path}: ${res.status} ${log.slice(-600)}`);return res.headers.get('location');}
try{
 for(let i=0;i<60;i++){try{const r=await request('/');if(r.status===200)break;}catch{}await new Promise(r=>setTimeout(r,300));}
 assert.match(await page('/workspace'),/Sign in to Build/);
 assert.match(await page('/assignments'),/Assessment/);
 assert.match(await submit('/workspace?mode=register',{email,password:initial,name:'Fixture Developer'}),/check-email/);
 assert.equal(confirmed,false);assert.equal(registered,true);
 assert.match(await submit('/workspace?mode=resend',{email}),/check-email/);
 assert.match(await submit('/auth/confirm?token_hash='+ 'b'.repeat(64)+'&type=email',{token_hash:'b'.repeat(64),type:'email'}),/expired/);
 assert.match(await submit('/workspace',{email,password:initial}),/notice=failed/);
 const confirmPath='/auth/confirm?token_hash='+ 'a'.repeat(64)+'&type=email';
 await page(confirmPath);assert.equal(confirmed,false,'viewing email link must not consume token');
 assert.equal(await submit(confirmPath,{token_hash:'a'.repeat(64),type:'email'}),'/workspace');
 assert.ok(lastSetCookies.some(c=>c.startsWith('build-auth')&&/httponly/i.test(c)&&!/;\s*domain=/i.test(c)),'auth cookie must be HTTP-only and host-only');
 assert.match(await page('/workspace'),/Welcome, Fixture Developer/);
 assert.match(await page('/workspace',false),/Sign in to Build/);
 const unauthenticated=await fetch(base+'/workspace',{headers:{cookie:'build-auth=invalid-forged-token'}});assert.match(await unauthenticated.text(),/Sign in to Build/);
 const privatePage=await request('/workspace');assert.match(privatePage.headers.get('cache-control')||'',/no-store/);
 const authCookie=[...jar].find(([key])=>key.startsWith('build-auth'));
 assert.ok(authCookie,'session cookie missing');
 assert.match(await submit('/workspace',{}),/signed-out/);
 assert.match(await page('/workspace'),/Sign in to Build/);
 assert.equal(await submit('/workspace',{email,password:initial}),'/workspace');
 assert.match(await page('/workspace'),/Welcome, Fixture Developer/);
 assert.match(await submit('/workspace',{}),/signed-out/);
 assert.match(await submit('/workspace?mode=forgot',{email}),/recovery-email/);
 assert.equal(await submit('/auth/confirm?token_hash='+ 'a'.repeat(64)+'&type=recovery',{token_hash:'a'.repeat(64),type:'recovery'}),'/auth/reset');
 assert.match(await submit('/auth/reset',{password:updated,confirm:updated}),/password-changed/);
 assert.match(await submit('/workspace',{}),/signed-out/);
 assert.match(await submit('/workspace',{email,password:initial}),/notice=failed/);
 assert.equal(await submit('/workspace',{email,password:updated}),'/workspace');
 assert.match(await page('/workspace'),/Welcome, Fixture Developer/);
 assert.ok(requests.some(([,path])=>path.endsWith('/verify')));
 console.log('PASS: production Next workspace: registration, email confirmation click, isolated sessions, sign-out, sign-in, reset, old-password rejection (mock provider)');
}finally{child.kill('SIGTERM');fake.close();}
