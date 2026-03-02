import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthHeaderMeta from '../components/AuthHeaderMeta';
import { register } from '../api/auth.api.js';
import { UserPlus, User, Lock } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      setError('');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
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
            <UserPlus size={28} color="var(--primary)" style={{ flexShrink: 0, marginTop: '-2px' }} />
            <h2 style={{ margin: 0, lineHeight: 1 }}>Register</h2>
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
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
              <Link to="/" className="btn btn-secondary">Back to Login</Link>
            </div>
          </form>
        </div>

        <aside className="auth-side">
          <div className="auth-side-card">
            <h3>Get Started</h3>
            <p>Create an account to start tracking exams and viewing reports.</p>
            <ul>
              <li>Create and manage exam records</li>
              <li>See subject-wise performance</li>
              <li>Download CSV reports</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
