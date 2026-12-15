import { useState } from 'react';

const EMPTY = { name: '', category: 'Electronics', store: '', serialNumber: '', price: '', purchaseDate: '', warrantyMonths: 12 };
const CATEGORIES = ['Electronics', 'Appliance', 'Furniture', 'Vehicle', 'Other'];

export default function ItemForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item ? { ...item, purchaseDate: item.purchaseDate.slice(0, 10) } : EMPTY);
  const [busy, setBusy] = useState(false);

  const field = (key, label, props) => (
    <label>{label}
      <input {...props} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const saved = await onSave({ ...form, price: Number(form.price) }, item?._id);
    setBusy(false);
    if (saved && !item) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      <h2>{item ? 'Edit product' : 'Add a product'}</h2>
      {field('name', 'Product name', { required: true, maxLength: 100 })}
      <label>Category
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      {field('purchaseDate', 'Purchase date', { type: 'date', required: true, max: new Date().toISOString().slice(0, 10) })}
      {field('warrantyMonths', 'Warranty (months)', { type: 'number', required: true, min: 1, max: 240 })}
      {field('price', 'Price (₹)', { type: 'number', min: 0, step: '0.01' })}
      {field('store', 'Store', { maxLength: 100 })}
      {field('serialNumber', 'Serial number', { maxLength: 60 })}
      <button disabled={busy}>{item ? 'Save changes' : 'Add product'}</button>
      {item && <button type="button" className="quiet" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
