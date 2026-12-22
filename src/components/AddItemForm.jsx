import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      const item = { name: name.trim() };
      if (price !== '') item.price = Number(price);
      await onAdd(item);
      setName('');
      setPrice('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>
      <label>
        Name <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>{' '}
      <label>
        Price{' '}
        <input type="number" min="0" step="0.01" value={price}
          onChange={(e) => setPrice(e.target.value)} />
      </label>{' '}
      <button type="submit" disabled={saving}>Add item</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}