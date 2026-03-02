import React, { useState, useEffect } from 'react';
import * as projectsAPI from '../api/projects.api';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Edit2, Trash2, Save, X } from 'lucide-react';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    score: '',
    date: '',
    description: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectsAPI.getProjects();
      setProjects(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch projects');
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        // don't force a navigation to /login here; show an unauthorized message instead
        setError('Unauthorized — please login to manage projects');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.subject || !formData.score || !formData.date) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        await projectsAPI.updateProject(editingId, formData);
      } else {
        await projectsAPI.createProject(formData);
      }

      setFormData({
        title: '',
        subject: '',
        score: '',
        date: '',
        description: ''
      });
      setEditingId(null);
      setError('');
      fetchProjects();
    } catch (err) {
      setError('Failed to save project');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (project) => {
    setFormData({
      title: project.title,
      subject: project.subject,
      score: project.score,
      date: project.date,
      description: project.description
    });
    setEditingId(project._id || project.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        setLoading(true);
        await projectsAPI.deleteProject(id);
        setError('');
        fetchProjects();
      } catch (err) {
        setError('Failed to delete project');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      subject: '',
      score: '',
      date: '',
      description: ''
    });
    setEditingId(null);
    setError('');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="app">
      <header className="header" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem 2rem', minHeight: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/logo.png" alt="Logo" style={{ height: '40px', width: '40px', borderRadius: '10px', backgroundColor: '#111827', padding: '4px', objectFit: 'contain' }} />
          <h1 style={{ margin: 0, fontSize: '1.5rem', textAlign: 'center' }}>Student Examination Management Portfolio</h1>
        </div>
        <button
          className="btn btn-secondary btn-logout"
          onClick={handleLogout}
          style={{
            position: 'absolute',
            right: '2rem',
            width: 'fit-content',
            padding: '0.25rem 0.75rem',
            fontSize: '0.85rem',
            borderRadius: '6px'
          }}
        >
          Logout
        </button>
      </header>

      <div className="container">
        <div className="form-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {editingId ?
              <Edit2 size={24} color="var(--primary)" style={{ flexShrink: 0, marginTop: '-2px' }} /> :
              <Plus size={24} color="var(--primary)" style={{ flexShrink: 0, marginTop: '-2px' }} />
            }
            <h2 style={{ margin: 0, lineHeight: 1 }}>{editingId ? 'Edit Project' : 'Add New Project'}</h2>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="title">Project Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter project title"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Enter subject"
                disabled={loading}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="score">Score (0-100) *</label>
                <input
                  type="number"
                  id="score"
                  name="score"
                  value={formData.score}
                  onChange={handleInputChange}
                  placeholder="Enter score"
                  min="0"
                  max="100"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter project description"
                rows="3"
                disabled={loading}
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : (editingId ? 'Update Project' : 'Add Project')}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={handleCancel} disabled={loading}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="projects-section">
          <div className="projects-top">
            <h2>📚 Projects ({projects.length})</h2>
          </div>

          {loading && projects.length === 0 && <p className="loading">Loading projects... ⏳</p>}

          {projects.length === 0 && !loading && (
            <div className="empty-state">
              <p>No projects yet. Add your first project! ✨</p>
            </div>
          )}

          <div className="projects-grid">
            {projects.map(project => (
              <div key={project._id || project.id} className="project-card">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className="score-badge">{project.score}/100</span>
                </div>

                <div className="project-details">
                  <p><strong>Subject:</strong> {project.subject}</p>
                  <p><strong>Date:</strong> {new Date(project.date).toLocaleDateString()}</p>
                  {project.description && (
                    <p><strong>Description:</strong> {project.description}</p>
                  )}
                </div>

                <div className="project-actions">
                  <button
                    className="btn btn-edit"
                    onClick={() => handleEdit(project)}
                    disabled={loading}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(project._id || project.id)}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
