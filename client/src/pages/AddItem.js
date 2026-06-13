import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { groceryService } from '../services/api';

const CATEGORIES = ['Fruits','Vegetables','Dairy','Grains & Cereals','Beverages','Snacks','Meat & Fish','Spices','Other'];
const UNITS = ['kg','g','L','ml','pieces','packets','bottles','cans'];

const AddItem = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'',category:'Other',quantity:'',unit:'pieces',minStockLevel:'1',expiryDate:'',price:'',notes:'' });
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      await groceryService.create({ ...form, quantity: parseFloat(form.quantity), minStockLevel: parseFloat(form.minStockLevel)||1, price: parseFloat(form.price)||0, expiryDate: form.expiryDate||null });
      setSuccess('Item added successfully!');
      setTimeout(() => navigate('/inventory'), 1000);
    } catch (err) { setError(err.response?.data?.message || 'Failed to add item'); }
    finally       { setLoading(false); }
  };

  return (
    <div>
      <div className="page-header"><h1>➕ Add Grocery Item</h1><p>Add a new item to your inventory</p></div>
      <div className="card" style={{ maxWidth: 700 }}>
        {error   && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group"><label>Item Name *</label><input type="text" name="name" className="form-control" placeholder="e.g. Basmati Rice" value={form.name} onChange={handleChange} required /></div>
            <div className="form-group"><label>Category</label><select name="category" className="form-control" value={form.category} onChange={handleChange}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div>
            <div className="form-group"><label>Quantity *</label><input type="number" name="quantity" className="form-control" placeholder="e.g. 5" min="0" step="0.1" value={form.quantity} onChange={handleChange} required /></div>
            <div className="form-group"><label>Unit</label><select name="unit" className="form-control" value={form.unit} onChange={handleChange}>{UNITS.map(u=><option key={u}>{u}</option>)}</select></div>
            <div className="form-group"><label>Minimum Stock Level</label><input type="number" name="minStockLevel" className="form-control" placeholder="Alert below this value" min="0" value={form.minStockLevel} onChange={handleChange} /></div>
            <div className="form-group"><label>Price (₹)</label><input type="number" name="price" className="form-control" placeholder="Price per unit" min="0" step="0.01" value={form.price} onChange={handleChange} /></div>
            <div className="form-group"><label>Expiry Date</label><input type="date" name="expiryDate" className="form-control" value={form.expiryDate} onChange={handleChange} /></div>
            <div className="form-group"><label>Notes</label><input type="text" name="notes" className="form-control" placeholder="Optional notes" value={form.notes} onChange={handleChange} /></div>
          </div>
          <div style={{ display:'flex', gap:12, marginTop:10 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Adding…' : '✅ Add Item'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/inventory')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AddItem;
