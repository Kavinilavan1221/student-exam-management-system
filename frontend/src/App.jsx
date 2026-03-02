import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Projects from './pages/Projects';
import Login from './pages/Login';
import Register from './pages/Register';
import Graphs from './pages/Graphs';
import Reports from './pages/Reports';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/register" element={<Register />} />
          <Route path="/graphs" element={<Graphs />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
