import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import * as projectsAPI from '../api/projects.api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import ErrorBoundary from '../components/ErrorBoundary';
import { FileText, TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Reports() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await projectsAPI.getProjects();
      setProjects(res.data || []);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load projects for reports');
         if (err.response?.status === 401) {
           localStorage.removeItem('token');
           // avoid forcing navigation here; present a clear message instead
           setError('Unauthorized — please login to view reports');
         }
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(() => {
    if (!projects.length) return { count: 0, avg: 0, min: 0, max: 0 };
    const scores = projects.map(p => Number(p.score || 0));
    const count = scores.length;
    const avg = Math.round((scores.reduce((a,b)=>a+b,0)/count)*100)/100;
    const min = Math.min(...scores);
    const max = Math.max(...scores);
    return { count, avg, min, max };
  }, [projects]);

  const subjectAverages = useMemo(() => {
    const map = {};
    projects.forEach(p => {
      const subject = p.subject || 'Unknown';
      const s = Number(p.score || 0);
      if (!map[subject]) map[subject] = { total: 0, count: 0 };
      map[subject].total += s;
      map[subject].count += 1;
    });
    const labels = Object.keys(map);
    const data = labels.map(l => Math.round((map[l].total / map[l].count) * 100) / 100);
    return { labels, data };
  }, [projects]);

  const exportCSV = () => {
    if (!projects.length) return;
    const headers = ['Title','Subject','Score','Date','Description'];
    const rows = projects.map(p => [p.title, p.subject, p.score, p.date, (p.description||'').replace(/\n/g,' ')]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports_projects_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const barOptions = useMemo(() => ({
    maintainAspectRatio: false,
    plugins: { title: { display: true, text: 'Average Score by Subject' }, legend: { display: false } },
    animation: { duration: 900, easing: 'easeOutQuart' },
  }), []);

  // build safe bar data object (avoid canvas gradients and functions)
  const barData = {
    labels: subjectAverages.labels || [],
    datasets: [
      {
        label: 'Avg Score',
        data: subjectAverages.data || [],
        backgroundColor: (subjectAverages.labels || []).map((_, i) => {
          const palette = [
            'rgba(6,182,212,0.9)',
            'rgba(99,102,241,0.9)',
            'rgba(249,115,22,0.9)',
            'rgba(16,185,129,0.9)',
            'rgba(245,158,11,0.9)',
            'rgba(236,72,153,0.9)',
          ];
          return palette[i % palette.length];
        }),
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="page reports-page">
      <div className="reports-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={28} color="#6366f1" />
          <h2>Reports</h2>
        </div>
        <div className="reports-actions">
          <button className="btn btn-secondary" onClick={fetchProjects} disabled={loading}>{loading ? 'Refreshing...' : 'Refresh'}</button>
          <button className="btn btn-primary" onClick={exportCSV} disabled={!projects.length}>Export CSV</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="reports-grid">
        <div className="stats-col">
          <div className="stat-card"> <div className="stat-value">{stats.count}</div> <div className="stat-label">Projects</div> </div>
          <div className="stat-card"> <div className="stat-value">{stats.avg}</div> <div className="stat-label">Average Score</div> </div>
          <div className="stat-card"> <div className="stat-value">{stats.max}</div> <div className="stat-label">Highest</div> </div>
          <div className="stat-card"> <div className="stat-value">{stats.min}</div> <div className="stat-label">Lowest</div> </div>
        </div>

        <div className="chart-col">
          <div className="chart-card">
            <div className="chart-wrap full-chart">
              { (barData.labels && barData.labels.length > 0) ? (
                <ErrorBoundary>
                  <Bar options={barOptions} data={barData} />
                </ErrorBoundary>
              ) : (
                <div className="empty-state">No data available to display. Add projects to generate reports.</div>
              ) }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
