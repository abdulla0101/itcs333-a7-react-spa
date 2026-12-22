import React, { useEffect, useState } from 'react';
import { getItems, createItem } from './api';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  // Fetch once when the app first mounts.
  useEffect(() => {
    getItems()
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(item) {
    const created = await createItem(item);
    // Update the list with the item the server sent back.
    setItems((current) => [...current, created]);
  }

  if (selected) {
    return (
      <main>
        <h1>Items</h1>
        <ItemDetail item={selected} onBack={() => setSelected(null)} />
      </main>
    );
  }

  return (
    <main>
      <h1>Items</h1>
      {loading && <p role="status">Loading items…</p>}
      {error && <p role="alert">Error: {error}</p>}
      {!loading && <ItemList items={items} onSelect={setSelected} />}
      <AddItemForm onAdd={handleAdd} />
    </main>
  );
}