import { useEffect, useState } from 'react';

const FESTIVAL_START_ISO = '2027-07-16T10:00:00+07:00';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function computeTimeLeft(): TimeLeft {
  const target = new Date(FESTIVAL_START_ISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    started: false,
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.started) {
    return (
      <div className="rounded-2xl bg-[#1E2A78] text-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] px-5 py-4">
        <p className="font-display font-bold text-lg text-[#FFE600]">
          Festival Sedang Berlangsung di Urban Forest Cipete!
        </p>
        <p className="text-sm text-white/85">Buka pukul 10.00–21.00 WIB · 16–18 Juli 2027</p>
      </div>
    );
  }

  const units = [
    { label: 'Hari', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Jam', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Menit', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Detik', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div aria-label="Hitung mundur menuju MaMiMuRia Fest 2027">
      <p className="text-xs font-extrabold uppercase tracking-wider text-white/95 mb-2">
        Hitung Mundur Pembukaan · 16 Juli 2027 · 10.00 WIB
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-xl bg-[#1E2A78] text-white border-2 border-[#111111] shadow-[3px_3px_0_#111111] px-1.5 sm:px-2.5 py-2 sm:py-2.5 text-center"
          >
            <div className="font-mono font-extrabold text-xl sm:text-3xl tabular-nums text-[#FFE600]">
              {unit.value}
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-white/90 mt-0.5 uppercase tracking-wide">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
