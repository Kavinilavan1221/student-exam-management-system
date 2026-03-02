import React, { useEffect, useState } from 'react';

export default function AuthHeaderMeta() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const formatTime = (d) => d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div className="auth-header-meta">
      <div className="auth-now">
        <div className="auth-now-time">{formatTime(now)}</div>
        <div className="auth-now-date">{dateStr}</div>
      </div>
    </div>
  );
}
