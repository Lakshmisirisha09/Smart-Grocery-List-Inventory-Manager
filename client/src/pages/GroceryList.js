import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { groceryService } from '../services/api';

const CATEGORIES = ['All','Fruits','Vegetables','Dairy','Grains & Cereals','Beverages','Snacks','Meat & Fish','Spices','Other'];

const stockStatus = (item) => {
  if (item.quantity === 0)                     return { label: 'Out of Stock', cls: 'badge-red'    };
  if (item.quantity <= item.minStockLevel)      return { label: 'Low Stock',    cls: 'badge-orange' };
  return                                              { label: 'In Stock',     cls: 'badge-green'  };
};

const expiryLabel = (expiryDate) => {
  if (!expiryDate) return null;
  const diff = Math.ceil((new Date(expiryDate) - Date.now()) / 864e5);
  if (diff < 0)  return { label: 'Expired',          cls: 'badge-red'    };
  if (diff <= 7) return { label: `Expires in ${diff}d`, cls: 'badge-orange' };
  return null;
};

const GroceryList = () => {
  const [items,    setItems]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('All');
  const [sort,     setSort]     = useState('');
  const navigate = useNavigate();

  const fetchItems = useCallback(async () => {
    try {
      const r = await groceryService.getAll({ search, category, sort });
      setItems(r.data.items);
    } catch (err) { console.error(err); }
    finally       { setLoading(false); }
  }, [search, category, sort]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    await groceryService.delete(id);
    setItems(prev => prev.filter(i => i._id !== id));
  };

  const handleQty = async (id, change) => {
    const r = await groceryService.updateQuantity(id, { change });
    setItems(prev => prev.map(i => i._id === id ? r.data.item : i));
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1>📋 Grocery Inventory</h1>
            <p>Manage all your grocery items — {items.length} items</p>
          </div>
          <Link to="/add" className="btn btn-primary" style={{ textDecoration: 'none' }}>+ Add Item</Link>
        </div>
      </div>

      <div className="toolbar">
        <input className="search-box" placeholder="🔍 Search items…"
          value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort: Recent</option>
          <option value="name">Sort: Name A-Z</option>
          <option value="quantity">Sort: Quantity</option>
          <option value="expiry">Sort: Expiry Date</option>
        </select>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">Loading items…</div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>No items found</h3>
            <p>Try a different search or <Link to="/add" style={{ color: '#2e7d32' }}>add a new item</Link></p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Item Name</th><th>Category</th><th>Quantity</th>
                  <th>Price</th><th>Expiry</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => {
                  const ss  = stockStatus(item);
                  const exp = expiryLabel(item.expiryDate);
                  return (
                    <tr key={item._id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                        {item.notes && <div style={{ fontSize: 11, color: '#aaa' }}>{item.notes}</div>}
                      </td>
                      <td><span className="badge badge-blue">{item.category}</span></td>
                      <td>
                        <div className="qty-control">
                          <button className="qty-btn" onClick={() => handleQty(item._id, -1)}>−</button>
                          <span className="qty-value">{item.quantity} {item.unit}</span>
                          <button className="qty-btn" onClick={() => handleQty(item._id,  1)}>+</button>
                        </div>
                        <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>Min: {item.minStockLevel}</div>
                      </td>
                      <td>{item.price ? `₹${item.price}` : '—'}</td>
                      <td>
                        <div>{item.expiryDate ? new Date(item.expiryDate).toLocaleDateString('en-IN') : '—'}</div>
                        {exp && <span className={`badge ${exp.cls}`} style={{ marginTop: 3, display: 'inline-block' }}>{exp.label}</span>}
                      </td>
                      <td><span className={`badge ${ss.cls}`}>{ss.label}</span></td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <button className="btn-icon" title="Edit"   onClick={() => navigate(`/edit/${item._id}`)}>✏️</button>
                        <button className="btn-icon" title="Delete" onClick={() => handleDelete(item._id)}>🗑️</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default GroceryList;
