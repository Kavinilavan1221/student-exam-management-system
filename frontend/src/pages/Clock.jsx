import React, { useEffect, useState } from 'react';
import { Clock as ClockIcon } from 'lucide-react';

export default function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // 12-hour format with leading zeros for hour and minute, plus AM/PM separated
  const fmtParts = (d) => {
    try {
      const parts = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: true }).formatToParts(d);
      const hour = parts.find(p => p.type === 'hour')?.value ?? '';
      const minute = parts.find(p => p.type === 'minute')?.value ?? '';
      const dayPeriod = parts.find(p => p.type === 'dayPeriod')?.value ?? '';
      return { time: `${hour}:${minute}`, meridiem: dayPeriod };
    } catch (e) {
      const t = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
      const m = t.split(' ').slice(-1)[0];
      const time = t.replace(/\s?(AM|PM|am|pm)$/, '');
      return { time, meridiem: m };
    }
  };

  return (
    <div className="page clock-page">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <ClockIcon size={28} color="#6366f1" />
        <h2>Live Clock</h2>
      </div>
      <div className="clock-card">
        {(() => {
          const p = fmtParts(now);
          return (
            <>
              <div className="clock-time">
                {p.time} <span className="clock-meridiem">{p.meridiem}</span>
              </div>
              <div className="clock-date">{now.toLocaleDateString()}</div>
            </>
          );
        })()}
      </div>
    </div>
  );
}
