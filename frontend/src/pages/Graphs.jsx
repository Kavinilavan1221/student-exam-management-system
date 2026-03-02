import React, { useMemo, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import ErrorBoundary from '../components/ErrorBoundary';
import { useEffect } from 'react';
import { BarChart3, LineChart, PieChart } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const labels = ['Math', 'Physics', 'Chemistry', 'Biology', 'English', 'History'];
const scores = [78, 92, 68, 81, 74, 86];

const barDataStatic = {
  labels,
  datasets: [
    {
      label: 'Score',
      data: scores,
      backgroundColor: [
        'rgba(99,102,241,0.9)',
        'rgba(249,115,22,0.9)',
        'rgba(245,158,11,0.9)',
        'rgba(16,185,129,0.9)',
        'rgba(99,102,241,0.9)',
        'rgba(6,182,212,0.9)',
      ],
      borderRadius: 8,
      barThickness: 34,
    },
  ],
};

const lineDataStatic = {
  labels,
  datasets: [
    {
      label: 'Score',
      data: scores,
      fill: true,
      backgroundColor: 'rgba(16,185,129,0.12)',
      borderColor: 'rgba(5,150,105,0.95)',
      tension: 0.3,
      pointRadius: 6,
    },
  ],
};

export default function Graphs() {
  const miniRefs = useRef([]);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const barOptions = useMemo(() => ({
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Subject Scores (Bar)', font: { size: 18 } },
    },
    animation: { easing: 'easeOutQuart', duration: 900 },
  }), []);

  const lineOptions = useMemo(() => ({
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Score Trend (Line)', font: { size: 18 } },
    },
    animation: { easing: 'easeOutCubic', duration: 1100 },
  }), []);

  // use static data objects to avoid runtime canvas issues
  const barData = barDataStatic;
  const lineData = lineDataStatic;

  return (
    <div className="page graphs-page">
      {!token && (
        <div className="error-message" style={{ marginBottom: '1rem' }}>
          You are viewing a read-only preview. Please login to enable downloads and full reports.
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <BarChart3 size={28} color="var(--primary)" style={{ flexShrink: 0, marginTop: '-2px' }} />
        <h2 style={{ margin: 0, lineHeight: 1 }}>Performance Dashboard</h2>
      </div>
      <p className="muted">Interactive, animated charts summarising student scores.</p>

      <section className="charts-grid">
        <div className="chart-card fade-in-up">
          <div className="chart-wrap">
            <ErrorBoundary>
              <Bar options={barOptions} data={barData} />
            </ErrorBoundary>
          </div>
        </div>

        <div className="chart-card fade-in-up" style={{ animationDelay: '120ms' }}>
          <div className="chart-wrap">
            <ErrorBoundary>
              <Line options={lineOptions} data={lineData} />
            </ErrorBoundary>
          </div>
        </div>
      </section>

      <section className="mini-charts">
        <h3 style={{ marginTop: '1.5rem' }}>Subject Snapshots</h3>
        <div className="mini-grid">
          {labels.map((label, i) => {
            const value = scores[i] ?? 0;
            const rest = Math.max(0, 100 - value);
            const colors = [
              ['#ef4444', '#fecaca'],
              ['#f97316', '#fed7aa'],
              ['#f59e0b', '#fde68a'],
              ['#10b981', '#bbf7d0'],
              ['#6366f1', '#c7d2fe'],
              ['#06b6d4', '#bfebf0'],
            ];
            const palette = colors[i % colors.length];
            const data = {
              labels: [label, 'Remaining'],
              datasets: [
                {
                  data: [value, rest],
                  backgroundColor: [palette[0], palette[1]],
                  hoverOffset: 6,
                },
              ],
            };

            return (
              <div className="mini-card" key={label}>
                <div className="mini-chart-wrap">
                  <Doughnut
                    data={data}
                    options={{
                      plugins: { legend: { display: false } },
                      maintainAspectRatio: false,
                      animation: { duration: 700, easing: 'easeOutQuad' },
                    }}
                    ref={(el) => (miniRefs.current[i] = el)}
                  />
                </div>
                <div className="mini-meta">
                  <div className="mini-title">{label}</div>
                  <div className="mini-value">{value}%</div>
                </div>
                <div className="mini-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      if (!token) {
                        alert('Login required to download charts');
                        return;
                      }
                      const chart = miniRefs.current[i];
                      try {
                        const url = chart?.toBase64Image ? chart.toBase64Image() : chart?.chartInstance?.toBase64Image?.();
                        if (url) {
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${label}_chart.png`;
                          a.click();
                        } else {
                          alert('Image export not available in this environment.');
                        }
                      } catch (e) {
                        console.error(e);
                        alert('Failed to export image');
                      }
                    }}
                  >
                    Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
