import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="app-footer">
      <div className="footer-inner">© {year} Student Exam — Built for learning</div>
    </footer>
  );
}
