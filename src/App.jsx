// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).


  /* TODO: list view, detail view, add-form, loading & error states */

  import React, { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) throw new Error('Failed to load items');
        const data = await res.json();
        if (!cancelled) setItems(data);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Something went wrong');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  async function addItem(name) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('Failed to add item');
    const created = await res.json();
    setItems((prev) => [...prev, created]);
  }

  return (
    <main>
      <h1>Items</h1>
      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">Error: {error}</p>}
      {!loading && !error && (
        <>
          <ItemList items={items} onSelect={setSelected} />
          {selected && (
            <ItemDetail item={selected} onClose={() => setSelected(null)} />
          )}
          <AddItemForm onAdd={addItem} />
        </>
      )}
    </main>
  );
}