import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthHeaderMeta from '../components/AuthHeaderMeta';
import { login } from '../api/auth.api.js';
import { LogIn, User, Lock } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(form);
      const token = res.data.token;
      localStorage.setItem('token', token);
      setError('');
      navigate('/projects');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-title-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <img src="/logo.png" alt="Logo" style={{ height: '45px', width: 'auto', borderRadius: '10px' }} />
          <h1 style={{ margin: 0 }}>Student Examination Management Portfolio</h1>
        </div>
        <AuthHeaderMeta />
      </div>
      <div className="auth-container">
        <div className="auth-form">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <LogIn size={28} color="var(--primary)" style={{ flexShrink: 0, marginTop: '-2px' }} />
            <h2 style={{ margin: 0, lineHeight: 1 }}>Login</h2>
          </div>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                <User size={16} color="var(--primary)" style={{ opacity: 0.8 }} />
                Username
              </label>
              <input name="username" value={form.username} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                <Lock size={16} color="var(--primary)" style={{ opacity: 0.8 }} />
                Password
              </label>
              <input type="password" name="password" value={form.password} onChange={handleChange} />
            </div>
            <div className="form-actions">
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
              <Link to="/register" className="btn btn-secondary">Register</Link>
            </div>
          </form>
        </div>

        <aside className="auth-side">
          <div className="auth-side-card">
            <h3>Welcome Back</h3>
            <p>Access your student exam records, add new exam results, and view performance charts.</p>
            <ul>
              <li>Secure JWT authentication</li>
              <li>CRUD for exam records</li>
              <li>Visual reports and charts</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
