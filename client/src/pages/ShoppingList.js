import React, { useState, useEffect } from 'react';
import { groceryService } from '../services/api';

const ShoppingList = () => {
  const [items,   setItems]   = useState([]);
  const [checked, setChecked] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    groceryService.getLowStock()
      .then(r => setItems(r.data.items))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const toggle    = id => setChecked(p => ({ ...p, [id]: !p[id] }));
  const needed    = i  => Math.max(0, i.minStockLevel * 2 - i.quantity);
  const totalCost = items.reduce((s, i) => s + (i.price ? needed(i) * i.price : 0), 0);

  if (loading) return <div className="loading">Building shopping list…</div>;

  return (
    <div>
      <div className="page-header">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
          <div><h1>🛍️ Shopping List</h1><p>{items.length} item{items.length !== 1 ? 's' : ''} need restocking</p></div>
          <button className="btn btn-secondary" onClick={() => window.print()}>🖨️ Print</button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="card"><div className="empty-state"><div className="empty-icon">🎉</div><h3>All stocked up!</h3><p>Nothing needs restocking right now.</p></div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead><tr><th></th><th>Item</th><th>Category</th><th>Have</th><th>Min Level</th><th>Buy</th><th>Est. Cost</th></tr></thead>
              <tbody>
                {items.map(item => (
                  <tr key={item._id} style={{ opacity: checked[item._id] ? .45 : 1 }}>
                    <td><input type="checkbox" checked={!!checked[item._id]} onChange={() => toggle(item._id)} style={{ width:16, height:16, cursor:'pointer' }} /></td>
                    <td style={{ fontWeight:600, textDecoration: checked[item._id] ? 'line-through' : 'none' }}>{item.name}</td>
                    <td><span className="badge badge-blue">{item.category}</span></td>
                    <td>{item.quantity} {item.unit}</td>
                    <td>{item.minStockLevel} {item.unit}</td>
                    <td><strong>{needed(item)} {item.unit}</strong></td>
                    <td>{item.price ? `₹${(needed(item) * item.price).toFixed(2)}` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop:16, padding:'14px 16px', background:'#f8faf8', borderRadius:8, fontWeight:600, fontSize:14 }}>
            💰 Estimated Total: ₹{totalCost.toFixed(2)}
          </div>
        </div>
      )}
    </div>
  );
};
export default ShoppingList;
