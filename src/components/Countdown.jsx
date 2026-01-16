import { useEffect, useState } from "react";

export default function Countdown() {
  const weddingDate = new Date("2026-02-06");

  const calculateTime = () => {
    const diff = weddingDate - new Date();
    return {
      days: Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24))),
      hours: Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24)),
      minutes: Math.max(0, Math.floor((diff / 1000 / 60) % 60)),
      seconds: Math.max(0, Math.floor((diff / 1000) % 60)),
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown">
      <h2>Big Day Countdown</h2>
      <div className="timer">
  {Object.entries(time).map(([key, value]) => (
    <div key={key} className="time-box">
      <span>{value}</span>
      <p>{key}</p>
    </div>
  ))}
</div>
    </section>
  );
}