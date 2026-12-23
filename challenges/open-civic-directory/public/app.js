const list = document.querySelector('#resources');
const status = document.querySelector('#status');

function card(resource) {
  const item = document.createElement('li');
  const heading = document.createElement('h3');
  heading.textContent = resource.name;
  const meta = document.createElement('p');
  meta.className = 'meta';
  meta.textContent = resource.city + ' · ' + resource.category;
  const description = document.createElement('p');
  description.textContent = resource.description;
  const access = document.createElement('p');
  access.textContent = 'Fictional step-free access: ' + (resource.stepFree ? 'yes' : 'no');
  // Full-stack track extension point: a control to open resource details.
  item.append(heading, meta, description, access);
  return item;
}

async function load() {
  try {
    const response = await fetch('/api/resources');
    if (!response.ok) throw new Error('Could not load directory');
    const { resources } = await response.json();
    // Frontend track extension point: maintain and filter the loaded list.
    list.replaceChildren(...resources.map(card));
    status.textContent = resources.length ? resources.length + ' fictional resources' : 'No fictional resources found.';
  } catch {
    list.replaceChildren();
    status.textContent = 'Could not load the example directory. Refresh to try again.';
  }
}

load();
