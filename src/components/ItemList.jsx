import React from 'react';

export default function ItemList({ items, onSelect }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} onClick={() => onSelect(item)} style={{ cursor: 'pointer' }}>
          {item.name}
        </li>
      ))}
    </ul>
  );
}