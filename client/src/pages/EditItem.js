import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { groceryService } from '../services/api';

const CATEGORIES = ['Fruits','Vegetables','Dairy','Grains & Cereals','Beverages','Snacks','Meat & Fish','Spices','Other'];
const UNITS = ['kg','g','L','ml','pieces','packets','bottles','cans'];

const EditItem = () => {
  const navigate = useNavigate();
  const { id }   = useParams();
  const [form, setForm] = useState({ name:'',category:'Other',quantity:'',unit:'pieces',minStockLevel:'1',expiryDate:'',price:'',notes:'' });
  const [error,       setError]       = useState('');
  const [loading,     setLoading]     = useState(false);
  const [fetchLoading,setFetchLoading]= useState(true);

  useEffect(() => {
    groceryService.getOne(id)
      .then(r => {
        const i = r.data;
        setForm({ name: i.name, category: i.category, quantity: i.quantity, unit: i.unit, minStockLevel: i.minStockLevel, expiryDate: i.expiryDate ? i.expiryDate.split('T')[0] : '', price: i.price||'', notes: i.notes||'' });
      })
      .catch(() => setError('Failed to load item'))
      .finally(() => setFetchLoading(false));
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      await groceryService.update(id, { ...form, quantity: parseFloat(form.quantity), minStockLevel: parseFloat(form.minStockLevel)||1, price: parseFloat(form.price)||0, expiryDate: form.expiryDate||null });
      navigate('/inventory');
    } catch (err) { setError(err.response?.data?.message || 'Failed to update item'); setLoading(false); }
  };

  if (fetchLoading) return <div className="loading">Loading item…</div>;

  return (
    <div>
      <div className="page-header"><h1>✏️ Edit Item</h1><p>Update grocery item details</p></div>
      <div className="card" style={{ maxWidth: 700 }}>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group"><label>Item Name *</label><input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required /></div>
            <div className="form-group"><label>Category</label><select name="category" className="form-control" value={form.category} onChange={handleChange}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div>
            <div className="form-group"><label>Quantity *</label><input type="number" name="quantity" className="form-control" min="0" step="0.1" value={form.quantity} onChange={handleChange} required /></div>
            <div className="form-group"><label>Unit</label><select name="unit" className="form-control" value={form.unit} onChange={handleChange}>{UNITS.map(u=><option key={u}>{u}</option>)}</select></div>
            <div className="form-group"><label>Minimum Stock Level</label><input type="number" name="minStockLevel" className="form-control" min="0" value={form.minStockLevel} onChange={handleChange} /></div>
            <div className="form-group"><label>Price (₹)</label><input type="number" name="price" className="form-control" min="0" step="0.01" value={form.price} onChange={handleChange} /></div>
            <div className="form-group"><label>Expiry Date</label><input type="date" name="expiryDate" className="form-control" value={form.expiryDate} onChange={handleChange} /></div>
            <div className="form-group"><label>Notes</label><input type="text" name="notes" className="form-control" value={form.notes} onChange={handleChange} /></div>
          </div>
          <div style={{ display:'flex', gap:12, marginTop:10 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving…' : '💾 Save Changes'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/inventory')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default EditItem;
