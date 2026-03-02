import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SmallClock from './SmallClock';


export default function Header() {
  const loc = useLocation();
  const isActive = (path) => (loc.pathname === path ? 'nav-link active' : 'nav-link');
  const navigate = useNavigate();

  const guardClick = (e, path) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const protectedPaths = ['/projects', '/graphs', '/reports'];
    if (!token && protectedPaths.includes(path)) {
      e.preventDefault();
      navigate('/');
    }
  };

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand">
          <Link to={token ? "/projects" : "/"} className="brand-link">
            <img src="/logo.png" alt="Logo" className="brand-logo" style={{ height: '40px', width: '40px', marginRight: '10px', verticalAlign: 'middle', borderRadius: '10px', backgroundColor: '#111827', padding: '4px', objectFit: 'contain' }} />
            Student Exam
          </Link>
        </div>
        <nav className="nav">
          <Link className={isActive('/projects')} to="/projects" onClick={(e) => guardClick(e, '/projects')}>
            Projects
          </Link>
          <Link className={isActive('/graphs')} to="/graphs" onClick={(e) => guardClick(e, '/graphs')}>
            Graphs
          </Link>
          <Link className={isActive('/reports')} to="/reports" onClick={(e) => guardClick(e, '/reports')}>
            Reports
          </Link>
          <Link className={isActive('/')} to="/">Login</Link>
        </nav>
        <div className="header-controls">
          <div className="header-clock-wrapper">
            <SmallClock />
          </div>
        </div>
      </div>
    </header>
  );
}
