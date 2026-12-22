import React from 'react';

export default function ItemDetail({ item, onBack }) {
  const price =
    typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : 'not set';

  return (
    <section>
      <h2>{item.name}</h2>
      <p>Price: {price}</p>
      <button type="button" onClick={onBack}>Back to list</button>
    </section>
  );
}