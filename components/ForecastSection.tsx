'use client';

import { useState } from 'react';
import { Droplets, Sun, Wind } from 'lucide-react';
import type { AtmosphericTheme } from '@/lib/atmospheric-theme';
import type { DailyForecastItem, HourlyForecastItem } from '@/lib/types';
import { WeatherIcon } from './WeatherIcon';

interface ForecastSectionProps {
  hourly24: HourlyForecastItem[];
  daily7: DailyForecastItem[];
  theme: AtmosphericTheme;
}

export function ForecastSection({
  hourly24,
  daily7,
  theme,
}: ForecastSectionProps) {
  const [selectedHourIdx, setSelectedHourIdx] = useState(0);

  const safeHourIdx = selectedHourIdx < hourly24.length ? selectedHourIdx : 0;
  const activeHour = hourly24[safeHourIdx];

  // Global min and max across 7 days for accurate visual range bar scaling
  const weekMin = daily7.reduce(
    (min, d) => Math.min(min, d.tempMin),
    daily7[0]?.tempMin ?? 0
  );
  const weekMax = daily7.reduce(
    (max, d) => Math.max(max, d.tempMax),
    daily7[0]?.tempMax ?? 25
  );
  const weekSpan = Math.max(1, weekMax - weekMin);

  return (
    <section
      id="tahminler"
      aria-label="Saatlik ve 7 Günlük Hava Tahmini"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* 24-Hour Interactive Timeline */}
      <div
        className={`lg:col-span-7 rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${theme.surfaceClass}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className={`font-display text-xl font-semibold ${theme.textPrimary}`}>
              24 Saatlik Tahmin
            </h2>
            <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
              Detayları görmek için bir saat diliminin üzerine gelin veya dokunun
            </p>
          </div>
          {activeHour && (
            <div className={`text-sm tabular-nums ${theme.textSecondary}`}>
              <span className="font-semibold">{activeHour.hourLabel}</span>
              <span className="mx-1.5 opacity-60" aria-hidden="true">
                ·
              </span>
              <span>{activeHour.conditionLabel}</span>
            </div>
          )}
        </div>

        {/* Horizontal Scrollable Hour Buttons */}
        <div
          role="listbox"
          aria-label="Saatlik hava durumu zaman çizelgesi"
          className="flex items-stretch gap-2 overflow-x-auto pb-3 timeline-scroll"
        >
          {hourly24.map((hour, index) => {
            const isSelected = index === safeHourIdx;
            return (
              <button
                key={hour.isoTime}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedHourIdx(index)}
                onMouseEnter={() => setSelectedHourIdx(index)}
                className={`min-w-[74px] min-h-[124px] px-3 py-3 rounded-2xl flex flex-col items-center justify-between gap-2 transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  isSelected
                    ? theme.activeControlClass
                    : `${theme.surfaceInteractiveClass} ${theme.textSecondary}`
                }`}
              >
                <span className="text-xs font-medium tabular-nums whitespace-nowrap">
                  {hour.hourLabel}
                </span>

                <WeatherIcon
                  kind={hour.iconKind}
                  className="w-6 h-6"
                  isLightCanvas={
                    isSelected ? !theme.isLightCanvas && theme.activeControlClass.includes('bg-white') : theme.isLightCanvas
                  }
                />

                <span className="font-display text-base font-semibold tabular-nums">
                  {Math.round(hour.temperature)}°
                </span>

                <span
                  className={`text-[11px] tabular-nums inline-flex items-center gap-0.5 ${
                    isSelected ? 'opacity-85' : theme.textMuted
                  }`}
                >
                  <Droplets className="w-3 h-3" aria-hidden="true" />%
                  {Math.round(hour.precipitationProbability)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Highlighted Hour Inline Details */}
        {activeHour && (
          <div
            className={`mt-4 pt-4 border-t grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm ${theme.dividerClass}`}
          >
            <div>
              <span className={`text-xs block ${theme.textMuted}`}>Seçili Saat</span>
              <span className={`font-semibold tabular-nums mt-0.5 block ${theme.textPrimary}`}>
                {activeHour.hourLabel} · {Math.round(activeHour.temperature)}°C
              </span>
            </div>
            <div>
              <span className={`text-xs block ${theme.textMuted}`}>Yağış İhtimali</span>
              <span
                className={`font-semibold tabular-nums mt-0.5 inline-flex items-center gap-1 ${theme.textPrimary}`}
              >
                <Droplets className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />%
                {Math.round(activeHour.precipitationProbability)}
              </span>
            </div>
            <div>
              <span className={`text-xs block ${theme.textMuted}`}>Rüzgâr</span>
              <span
                className={`font-semibold tabular-nums mt-0.5 inline-flex items-center gap-1 ${theme.textPrimary}`}
              >
                <Wind className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                {Math.round(activeHour.windSpeed)} km/s
              </span>
            </div>
            <div>
              <span className={`text-xs block ${theme.textMuted}`}>UV İndeksi</span>
              <span
                className={`font-semibold tabular-nums mt-0.5 inline-flex items-center gap-1 ${theme.textPrimary}`}
              >
                <Sun className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                {Math.round(activeHour.uvIndex * 10) / 10}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 7-Day Outlook */}
      <div
        className={`lg:col-span-5 rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${theme.surfaceClass}`}
      >
        <div className="mb-4">
          <h2 className={`font-display text-xl font-semibold ${theme.textPrimary}`}>
            7 Günlük Görünüm
          </h2>
          <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
            Haftalık en düşük ve en yüksek sıcaklık dağılımı
          </p>
        </div>

        <ul className={`divide-y ${theme.dividerClass}`}>
          {daily7.map((day) => {
            const leftPercent = ((day.tempMin - weekMin) / weekSpan) * 100;
            const widthPercent = Math.max(
              8,
              ((day.tempMax - day.tempMin) / weekSpan) * 100
            );

            return (
              <li
                key={day.date}
                className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-sm"
              >
                <div className="w-24 sm:w-28 shrink-0">
                  <p className={`font-semibold truncate ${theme.textPrimary}`}>
                    {day.dayName}
                  </p>
                  <p className={`text-xs ${theme.textMuted}`}>{day.shortDate}</p>
                </div>

                <div className="flex items-center gap-2 w-16 shrink-0">
                  <WeatherIcon
                    kind={day.iconKind}
                    className="w-5 h-5 shrink-0"
                    isLightCanvas={theme.isLightCanvas}
                  />
                  <span
                    className={`text-xs tabular-nums ${
                      day.precipitationProbabilityMax >= 30
                        ? theme.isLightCanvas
                          ? 'text-sky-700 font-semibold'
                          : 'text-sky-300 font-semibold'
                        : theme.textMuted
                    }`}
                  >
                    %{Math.round(day.precipitationProbabilityMax)}
                  </span>
                </div>

                {/* Temperature Range Bar */}
                <div className="flex items-center gap-2.5 flex-1 min-w-[110px]">
                  <span className={`text-xs tabular-nums w-7 text-right ${theme.textMuted}`}>
                    {Math.round(day.tempMin)}°
                  </span>

                  <div
                    className={`relative h-1.5 flex-1 rounded-full overflow-hidden ${
                      theme.isLightCanvas ? 'bg-slate-900/10' : 'bg-white/15'
                    }`}
                    aria-label={`${day.dayName}: en düşük ${Math.round(day.tempMin)} derece, en yüksek ${Math.round(day.tempMax)} derece`}
                  >
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-orange-400"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${Math.min(100 - leftPercent, widthPercent)}%`,
                      }}
                    />
                  </div>

                  <span
                    className={`text-xs font-semibold tabular-nums w-7 ${theme.textPrimary}`}
                  >
                    {Math.round(day.tempMax)}°
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
