import React, { useEffect, useState } from 'react';

export default function SmallClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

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

  const p = fmtParts(now);
  const dateStr = now.toLocaleDateString();

  return (
    <div className="header-clock" aria-hidden>
      <div className="header-clock-time">
        {p.time}
        <span className="header-clock-meridiem">{p.meridiem}</span>
      </div>
      <div className="header-clock-date">{dateStr}</div>
    </div>
  );
}
