// Fake /api/items for `npm run dev` only. Data resets on page reload.
const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
];
const realFetch = window.fetch.bind(window);

window.fetch = async (url, options = {}) => {
  if (url !== '/api/items') return realFetch(url, options);

  await new Promise((resolve) => setTimeout(resolve, 400));
  if (options.method === 'POST') {
    const item = { id: items.length + 1, ...JSON.parse(options.body) };
    items.push(item);
    return Response.json(item, { status: 201 });
  }
  return Response.json(items);
};