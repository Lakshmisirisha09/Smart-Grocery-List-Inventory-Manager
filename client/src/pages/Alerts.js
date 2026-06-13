import React, { useState, useEffect } from 'react';
import { groceryService } from '../services/api';

const Alerts = () => {
  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([groceryService.getLowStock(), groceryService.getExpiringSoon()])
      .then(([ls, ex]) => { setLowStock(ls.data.items); setExpiring(ex.data.items); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const daysLeft = d => Math.ceil((new Date(d) - Date.now()) / 864e5);

  if (loading) return <div className="loading">Loading alerts…</div>;

  return (
    <div>
      <div className="page-header"><h1>🔔 Alerts</h1><p>Items that need your attention</p></div>

      <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="stat-card"><div className="stat-icon orange">⚠️</div><div><div className="stat-number" style={{ color:'#e65100' }}>{lowStock.length}</div><div className="stat-label">Low Stock Alerts</div></div></div>
        <div className="stat-card"><div className="stat-icon red">⏰</div><div><div className="stat-number" style={{ color:'#c62828' }}>{expiring.length}</div><div className="stat-label">Expiry Alerts</div></div></div>
      </div>

      {/* Low Stock */}
      <div className="card">
        <h3 style={{ color:'#e65100', marginBottom:14 }}>⚠️ Low Stock Items ({lowStock.length})</h3>
        {lowStock.length === 0
          ? <p style={{ color:'#2e7d32', fontSize:14 }}>✅ All items are well stocked!</p>
          : lowStock.map(item => (
            <div key={item._id} className="alert-item low-stock">
              <div className="alert-item-info">
                <h4>{item.name}</h4>
                <p>Current: {item.quantity} {item.unit} &nbsp;|&nbsp; Min Level: {item.minStockLevel} {item.unit} &nbsp;|&nbsp; {item.category}</p>
              </div>
              <span className="badge badge-orange">Low Stock</span>
            </div>
          ))
        }
      </div>

      {/* Expiry */}
      <div className="card">
        <h3 style={{ color:'#c62828', marginBottom:14 }}>⏰ Expiry Alerts ({expiring.length})</h3>
        {expiring.length === 0
          ? <p style={{ color:'#2e7d32', fontSize:14 }}>✅ No items expiring soon!</p>
          : expiring.map(item => {
              const d = daysLeft(item.expiryDate);
              return (
                <div key={item._id} className={`alert-item ${d >= 0 ? 'expiring' : ''}`}
                  style={d < 0 ? { background:'#ffebee', borderLeft:'4px solid #b71c1c' } : {}}>
                  <div className="alert-item-info">
                    <h4>{item.name}</h4>
                    <p>Expires: {new Date(item.expiryDate).toLocaleDateString('en-IN')} &nbsp;|&nbsp; {item.category} &nbsp;|&nbsp; Qty: {item.quantity} {item.unit}</p>
                  </div>
                  <span className={`badge ${d < 0 ? 'badge-red' : 'badge-orange'}`}>
                    {d < 0 ? 'Expired' : `${d} day${d !== 1 ? 's' : ''} left`}
                  </span>
                </div>
              );
            })
        }
      </div>
    </div>
  );
};
export default Alerts;
