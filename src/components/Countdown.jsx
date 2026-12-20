import { useEffect, useState } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function timeLeft(target, now) {
  const ms = Math.max(0, target - now);
  return {
    ms,
    days: Math.floor(ms / DAY),
    hours: Math.floor((ms % DAY) / HOUR),
    minutes: Math.floor((ms % HOUR) / MINUTE),
    seconds: Math.floor((ms % MINUTE) / SECOND),
  };
}

const pad = (n) => String(n).padStart(2, "0");

// Live countdown to `startsAt`. Shows a "live" message between `startsAt`
// and `endsAt`, and a "concluded" message after `endsAt`.
export default function Countdown({ startsAt, endsAt, name }) {
  const start = new Date(startsAt).getTime();
  const end = new Date(endsAt).getTime();
  const [now, setNow] = useState(() => Date.now());
  const left = timeLeft(start, now);
  const ended = now >= end;

  useEffect(() => {
    if (ended) return undefined;
    const id = setInterval(() => setNow(Date.now()), SECOND);
    return () => clearInterval(id);
  }, [ended]);

  if (ended) {
    return <p className="countdown-status">{name} has concluded. Thank you for joining us!</p>;
  }
  if (left.ms === 0) {
    return <p className="countdown-status">{name} is live now!</p>;
  }

  const units = [
    [left.days, "Days"],
    [left.hours, "Hours"],
    [left.minutes, "Min"],
    [left.seconds, "Sec"],
  ];

  return (
    <div className="countdown">
      <p className="countdown-label">Conference begins in</p>
      <div
        className="countdown-units"
        role="timer"
        aria-label={`${left.days} days, ${left.hours} hours and ${left.minutes} minutes until the conference begins`}
      >
        {units.map(([value, label], i) => (
          <div className="countdown-group" key={label} aria-hidden="true">
            {i > 0 && <span className="countdown-sep">:</span>}
            <div className="countdown-box">
              <span className="countdown-num">{pad(value)}</span>
              <span className="countdown-unit">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
