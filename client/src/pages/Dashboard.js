import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    dashboardService.getSummary()
      .then(r => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard…</div>;

  const stats = [
    { icon: '📦', label: 'Total Items',    value: data?.totalItems        || 0, cls: 'green'  },
    { icon: '⚠️',  label: 'Low Stock',      value: data?.lowStockItems     || 0, cls: 'orange' },
    { icon: '⏰', label: 'Expiring Soon',   value: data?.expiringSoonItems || 0, cls: 'red'    },
    { icon: '🗑️', label: 'Expired Items',  value: data?.expiredItems      || 0, cls: 'blue'   },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>👋 Welcome back, {user?.name}!</h1>
        <p>Here's your grocery inventory overview for today</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {stats.map(s => (
          <div className="stat-card" key={s.label}>
            <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
            <div>
              <div className="stat-number">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        {/* Quick Actions */}
        <div className="card">
          <h3 style={{ marginBottom: 14, color: '#1b5e20' }}>⚡ Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/add"           className="btn btn-primary"   style={{ textAlign: 'center' }}>+ Add New Item</Link>
            <Link to="/inventory"     className="btn btn-secondary" style={{ textAlign: 'center' }}>📋 View Inventory</Link>
            <Link to="/alerts"        className="btn btn-secondary" style={{ textAlign: 'center' }}>🔔 View Alerts</Link>
            <Link to="/shopping-list" className="btn btn-secondary" style={{ textAlign: 'center' }}>🛍️ Shopping List</Link>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="card">
          <h3 style={{ marginBottom: 14, color: '#1b5e20' }}>📊 Category Breakdown</h3>
          {data?.categoryData?.length > 0 ? data.categoryData.map(cat => (
            <div key={cat.name} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 3 }}>
                <span>{cat.name}</span>
                <span style={{ fontWeight: 600 }}>{cat.count}</span>
              </div>
              <div className="stock-bar">
                <div className="stock-bar-fill"
                  style={{ width: `${(cat.count / (data.totalItems || 1)) * 100}%`, background: '#2e7d32' }} />
              </div>
            </div>
          )) : <p style={{ color: '#aaa', fontSize: 13 }}>No items yet — add some groceries!</p>}
        </div>
      </div>

      {/* Recent Items */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ color: '#1b5e20' }}>🕐 Recently Added</h3>
          <Link to="/inventory" style={{ color: '#2e7d32', fontSize: 13, textDecoration: 'none' }}>View all →</Link>
        </div>

        {data?.recentItems?.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Name</th><th>Category</th><th>Quantity</th><th>Status</th></tr></thead>
              <tbody>
                {data.recentItems.map(item => (
                  <tr key={item._id}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td><span className="badge badge-blue">{item.category}</span></td>
                    <td>{item.quantity} {item.unit}</td>
                    <td>
                      <span className={`badge ${item.isLowStock ? 'badge-red' : 'badge-green'}`}>
                        {item.isLowStock ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No items yet</h3>
            <p>Add your first grocery item to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
