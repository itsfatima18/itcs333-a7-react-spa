import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setMessage('Please enter a value');
      return;
    }
    try {
      await onAdd(name.trim());
      setName('');
      setMessage('');
    } catch {
      setMessage('Could not save, try again');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>
      <input id="item-name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}