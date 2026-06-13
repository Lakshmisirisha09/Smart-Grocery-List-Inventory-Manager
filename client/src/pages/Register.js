import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form,    setForm]    = useState({ name: '', email: '', password: '', confirm: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate     = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6)       return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🛒</div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Start managing your grocery inventory</p>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          {[
            { label: 'Full Name',        name: 'name',     type: 'text',     ph: 'Your full name'    },
            { label: 'Email Address',    name: 'email',    type: 'email',    ph: 'your@email.com'    },
            { label: 'Password',         name: 'password', type: 'password', ph: 'Min 6 characters'  },
            { label: 'Confirm Password', name: 'confirm',  type: 'password', ph: 'Repeat password'   },
          ].map(f => (
            <div className="form-group" key={f.name}>
              <label>{f.label}</label>
              <input type={f.type} name={f.name} className="form-control" placeholder={f.ph}
                value={form[f.name]} onChange={handleChange} required />
            </div>
          ))}
          <button type="submit" className="btn btn-primary"
            style={{ width: '100%', padding: '12px', marginTop: '6px' }} disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <div className="auth-link">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
