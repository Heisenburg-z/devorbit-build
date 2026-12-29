import { NextRequest, NextResponse } from "next/server";
export function GET(request: NextRequest) {
  return NextResponse.redirect(new URL("/workspace", request.url), { headers: { "Cache-Control": "no-store" } });
}
