const URL = '/api/items';

export async function getItems() {
  const res = await fetch(URL);
  if (!res.ok) throw new Error(`Failed to load items (${res.status})`);
  return res.json();
}

export async function createItem(item) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error(`Failed to add item (${res.status})`);
  return res.json();
}