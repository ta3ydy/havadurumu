'use client';

import type { AtmosphericTheme } from '@/lib/atmospheric-theme';

const RAIN_DROPS = [
  { left: '6%', delay: '0s', duration: '1.15s' },
  { left: '14%', delay: '0.4s', duration: '1.05s' },
  { left: '23%', delay: '0.2s', duration: '1.25s' },
  { left: '34%', delay: '0.7s', duration: '1.1s' },
  { left: '45%', delay: '0.15s', duration: '1.3s' },
  { left: '56%', delay: '0.55s', duration: '1.08s' },
  { left: '67%', delay: '0.35s', duration: '1.2s' },
  { left: '78%', delay: '0.8s', duration: '1.12s' },
  { left: '88%', delay: '0.25s', duration: '1.28s' },
  { left: '94%', delay: '0.6s', duration: '1.16s' },
];

const SNOW_FLAKES = [
  { left: '8%', delay: '0s', duration: '6.5s', size: 'w-1.5 h-1.5' },
  { left: '18%', delay: '1.4s', duration: '7.5s', size: 'w-2 h-2' },
  { left: '29%', delay: '0.6s', duration: '6.2s', size: 'w-1.5 h-1.5' },
  { left: '41%', delay: '2.1s', duration: '8s', size: 'w-2 h-2' },
  { left: '53%', delay: '0.9s', duration: '7s', size: 'w-1.5 h-1.5' },
  { left: '64%', delay: '1.8s', duration: '6.8s', size: 'w-2 h-2' },
  { left: '76%', delay: '0.3s', duration: '7.6s', size: 'w-1.5 h-1.5' },
  { left: '87%', delay: '2.5s', duration: '6.4s', size: 'w-2 h-2' },
];

const STARS = [
  { left: '10%', top: '12%', delay: '0s', duration: '4s' },
  { left: '22%', top: '8%', delay: '1.2s', duration: '3.5s' },
  { left: '35%', top: '19%', delay: '0.5s', duration: '5s' },
  { left: '48%', top: '11%', delay: '2s', duration: '4.2s' },
  { left: '61%', top: '7%', delay: '0.8s', duration: '3.8s' },
  { left: '74%', top: '16%', delay: '1.5s', duration: '4.6s' },
  { left: '85%', top: '9%', delay: '0.3s', duration: '3.4s' },
  { left: '92%', top: '22%', delay: '2.4s', duration: '4.8s' },
  { left: '16%', top: '28%', delay: '1.8s', duration: '4.1s' },
  { left: '68%', top: '26%', delay: '0.9s', duration: '5.2s' },
];

export function AtmosphericBackdrop({ theme }: { theme: AtmosphericTheme }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Radial ambient illumination */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ backgroundImage: theme.ambientGlow }}
      />

      {theme.effect === 'rain' && (
        <div className="absolute inset-0">
          {RAIN_DROPS.map((drop, i) => (
            <span
              key={i}
              className="animate-rain absolute top-0 w-px h-14 bg-gradient-to-b from-transparent via-sky-200/35 to-sky-100/10"
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}
        </div>
      )}

      {theme.effect === 'snow' && (
        <div className="absolute inset-0">
          {SNOW_FLAKES.map((flake, i) => (
            <span
              key={i}
              className={`animate-snow absolute top-0 rounded-full bg-white/80 shadow-sm ${flake.size}`}
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            />
          ))}
        </div>
      )}

      {theme.effect === 'stars' && (
        <div className="absolute inset-0">
          {STARS.map((star, i) => (
            <span
              key={i}
              className="animate-twinkle absolute w-1 h-1 rounded-full bg-white/80"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
