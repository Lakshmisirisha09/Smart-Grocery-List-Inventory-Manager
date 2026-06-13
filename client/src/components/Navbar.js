import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { path: '/',             icon: '🏠', label: 'Dashboard'     },
  { path: '/inventory',    icon: '📋', label: 'Inventory'      },
  { path: '/add',          icon: '➕', label: 'Add Item'       },
  { path: '/alerts',       icon: '🔔', label: 'Alerts'         },
  { path: '/shopping-list',icon: '🛍️', label: 'Shopping List'  },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span>🛒</span>
          <span>GroceryManager</span>
        </div>
        <div className="sidebar-user">👤 {user?.name}</div>
      </div>

      <ul className="sidebar-nav">
        {NAV.map(({ path, icon, label }) => (
          <li key={path}>
            <NavLink to={path} end={path === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
              <span className="nav-icon">{icon}</span>
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
      </div>
    </aside>
  );
};

export default Navbar;
