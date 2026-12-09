'use client';

import { motion } from 'motion/react';
import {
  Droplets,
  Gauge,
  Sun,
  Sunrise,
  Sunset,
  Wind,
} from 'lucide-react';
import type { AtmosphericTheme } from '@/lib/atmospheric-theme';
import type { WeatherData } from '@/lib/types';
import { getWindDirectionTurkish } from '@/lib/weather-codes';
import { WeatherIcon } from './WeatherIcon';

interface HeroWeatherSectionProps {
  data: WeatherData;
  theme: AtmosphericTheme;
}

function formatCurrentTurkishDate(): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(new Date());
  } catch {
    return 'Bugün';
  }
}

export function HeroWeatherSection({ data, theme }: HeroWeatherSectionProps) {
  const { location, current, todayHigh, todayLow, daily7 } = data;
  const today = daily7[0];
  const windDir = getWindDirectionTurkish(current.windDirection);

  return (
    <motion.section
      id="anlik-durum"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-3xl p-6 sm:p-8 transition-colors duration-300 ${theme.surfaceClass}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Primary Weather & Temperature Anchor */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className={`flex flex-wrap items-center gap-2 text-sm ${theme.textMuted}`}>
              <span>{formatCurrentTurkishDate()}</span>
              <span aria-hidden="true">·</span>
              <span>{[location.admin1, location.country].filter(Boolean).join(', ')}</span>
            </div>
            <h1
              className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance ${theme.textPrimary}`}
            >
              {location.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-start">
              <span
                className={`font-display text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter tabular-nums leading-none ${theme.textPrimary}`}
              >
                {Math.round(current.temperature)}
              </span>
              <span
                className={`font-display text-3xl sm:text-4xl font-semibold mt-1 ${theme.textSecondary}`}
              >
                °C
              </span>
            </div>

            <div className="flex items-center gap-4">
              <WeatherIcon
                kind={current.iconKind}
                className="w-14 h-14 sm:w-16 sm:h-16"
                isLightCanvas={theme.isLightCanvas}
              />
              <div>
                <p className={`text-xl sm:text-2xl font-semibold ${theme.textPrimary}`}>
                  {current.conditionLabel}
                </p>
                <p className={`text-sm sm:text-base tabular-nums mt-0.5 ${theme.textSecondary}`}>
                  Hissedilen {Math.round(current.apparentTemperature)}°
                  <span className="mx-2 opacity-60" aria-hidden="true">
                    ·
                  </span>
                  En Yüksek {Math.round(todayHigh)}° / En Düşük {Math.round(todayLow)}°
                </p>
              </div>
            </div>
          </div>

          {today && (
            <div
              className={`pt-4 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-sm ${theme.dividerClass} ${theme.textMuted}`}
            >
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Sunrise className="w-4 h-4" aria-hidden="true" />
                Gün Doğumu: <strong className={theme.textPrimary}>{today.sunrise}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Sunset className="w-4 h-4" aria-hidden="true" />
                Gün Batımı: <strong className={theme.textPrimary}>{today.sunset}</strong>
              </span>
              <span className="tabular-nums">
                Gece-Gündüz Farkı:{' '}
                <strong className={theme.textPrimary}>{data.dayNightDiff}°C</strong>
              </span>
            </div>
          )}
        </div>

        {/* Hairline-Divided Metric Grid (No nested card clutter) */}
        <div className="lg:col-span-5">
          <div
            className={`grid grid-cols-2 border-t border-l rounded-2xl overflow-hidden ${theme.dividerClass}`}
          >
            <div className={`p-4 sm:p-5 border-r border-b ${theme.dividerClass}`}>
              <div className={`flex items-center gap-2 text-xs font-medium ${theme.textMuted}`}>
                <Droplets className="w-4 h-4" aria-hidden="true" />
                <span>Nem Oranı</span>
              </div>
              <p
                className={`font-display text-2xl sm:text-3xl font-semibold tabular-nums mt-2 ${theme.textPrimary}`}
              >
                %{Math.round(current.humidity)}
              </p>
              <p className={`text-xs mt-1 ${theme.textMuted}`}>
                Bulutluluk %{Math.round(current.cloudCover)}
              </p>
            </div>

            <div className={`p-4 sm:p-5 border-r border-b ${theme.dividerClass}`}>
              <div className={`flex items-center gap-2 text-xs font-medium ${theme.textMuted}`}>
                <Wind className="w-4 h-4" aria-hidden="true" />
                <span>Rüzgâr</span>
              </div>
              <p
                className={`font-display text-2xl sm:text-3xl font-semibold tabular-nums mt-2 ${theme.textPrimary}`}
              >
                {Math.round(current.windSpeed)}{' '}
                <span className="text-base font-normal">km/s</span>
              </p>
              <p className={`text-xs mt-1 truncate ${theme.textMuted}`} title={windDir}>
                {windDir}
              </p>
            </div>

            <div className={`p-4 sm:p-5 border-r border-b ${theme.dividerClass}`}>
              <div className={`flex items-center gap-2 text-xs font-medium ${theme.textMuted}`}>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>UV İndeksi</span>
              </div>
              <p
                className={`font-display text-2xl sm:text-3xl font-semibold tabular-nums mt-2 ${theme.textPrimary}`}
              >
                {current.uvIndex}
              </p>
              <p className={`text-xs mt-1 ${theme.textMuted}`}>
                {data.lifestyle.uv.levelLabel} seviye
              </p>
            </div>

            <div className={`p-4 sm:p-5 border-r border-b ${theme.dividerClass}`}>
              <div className={`flex items-center gap-2 text-xs font-medium ${theme.textMuted}`}>
                <Gauge className="w-4 h-4" aria-hidden="true" />
                <span>Hava Kalitesi</span>
              </div>
              <p
                className={`font-display text-2xl sm:text-3xl font-semibold tabular-nums mt-2 ${theme.textPrimary}`}
              >
                {current.europeanAqi !== null ? Math.round(current.europeanAqi) : '—'}
              </p>
              <p className={`text-xs mt-1 ${theme.textMuted}`}>
                {current.aqiLabel}
                {current.pm25 !== null ? ` · PM2.5 ${Math.round(current.pm25)}` : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
