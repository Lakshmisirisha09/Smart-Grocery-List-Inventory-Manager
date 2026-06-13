import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import Login        from './pages/Login';
import Register     from './pages/Register';
import Dashboard    from './pages/Dashboard';
import GroceryList  from './pages/GroceryList';
import AddItem      from './pages/AddItem';
import EditItem     from './pages/EditItem';
import Alerts       from './pages/Alerts';
import ShoppingList from './pages/ShoppingList';

// Wrap page with sidebar layout
const Layout = ({ children }) => (
  <div className="app-layout">
    <Navbar />
    <div className="main-content">{children}</div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><Layout><GroceryList /></Layout></ProtectedRoute>} />
          <Route path="/add"       element={<ProtectedRoute><Layout><AddItem /></Layout></ProtectedRoute>} />
          <Route path="/edit/:id"  element={<ProtectedRoute><Layout><EditItem /></Layout></ProtectedRoute>} />
          <Route path="/alerts"    element={<ProtectedRoute><Layout><Alerts /></Layout></ProtectedRoute>} />
          <Route path="/shopping-list" element={<ProtectedRoute><Layout><ShoppingList /></Layout></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
