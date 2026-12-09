'use client';

import {
  Activity,
  Car,
  CheckCircle2,
  AlertTriangle,
  Sun,
  Umbrella,
} from 'lucide-react';
import type { AtmosphericTheme } from '@/lib/atmospheric-theme';
import type { LifestyleInsights } from '@/lib/types';

interface LifestyleInsightsGridProps {
  insights: LifestyleInsights;
  theme: AtmosphericTheme;
}

export function LifestyleInsightsGrid({
  insights,
  theme,
}: LifestyleInsightsGridProps) {
  const { umbrella, uv, outdoor, practical } = insights;

  return (
    <section
      id="yasam-ipuclari"
      aria-label="Günün Akıllı Yaşam İpuçları"
      className="space-y-4"
    >
      <div>
        <h2 className={`font-display text-2xl font-bold ${theme.textPrimary}`}>
          Günün Akıllı Yaşam İpuçları
        </h2>
        <p className={`text-sm mt-1 ${theme.textMuted}`}>
          Saatlik yağış, UV ışınımı, rüzgâr ve hava kalitesine göre günlük karar rehberi
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Şemsiye & Yağış Durumu */}
        <article
          className={`rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${theme.surfaceClass}`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Umbrella className={`w-5 h-5 shrink-0 ${theme.textPrimary}`} aria-hidden="true" />
                <h3 className={`font-display text-lg font-semibold ${theme.textPrimary}`}>
                  Şemsiye &amp; Yağış Durumu
                </h3>
              </div>

              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  umbrella.needed
                    ? theme.isLightCanvas
                      ? 'bg-sky-100 text-sky-900'
                      : 'bg-sky-400/20 text-sky-100'
                    : theme.isLightCanvas
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-emerald-400/20 text-emerald-100'
                }`}
              >
                {umbrella.needed ? (
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {umbrella.badgeText}
              </span>
            </div>

            <p className={`mt-4 text-sm leading-relaxed ${theme.textSecondary}`}>
              {umbrella.rainWindowText}
            </p>
          </div>

          <p className={`mt-4 pt-4 border-t text-xs ${theme.dividerClass} ${theme.textMuted}`}>
            {umbrella.summary}
          </p>
        </article>

        {/* 2. Güneş & Cilt Koruması */}
        <article
          className={`rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${theme.surfaceClass}`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Sun className={`w-5 h-5 shrink-0 ${theme.textPrimary}`} aria-hidden="true" />
                <h3 className={`font-display text-lg font-semibold ${theme.textPrimary}`}>
                  Güneş &amp; Cilt Koruması
                </h3>
              </div>

              <span
                className={`text-xs font-semibold tabular-nums px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 ${
                  uv.uvValue >= 6
                    ? theme.isLightCanvas
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-amber-400/25 text-amber-100'
                    : theme.isLightCanvas
                      ? 'bg-slate-900/5 text-slate-800'
                      : 'bg-white/12 text-white'
                }`}
              >
                UV {uv.uvValue} · {uv.levelLabel}
              </span>
            </div>

            <p className={`mt-4 text-sm font-medium ${theme.textPrimary}`}>
              {uv.spfAdvice}
            </p>
            <p className={`mt-1.5 text-sm leading-relaxed ${theme.textSecondary}`}>
              {uv.summary}
            </p>
          </div>

          <p className={`mt-4 pt-4 border-t text-xs tabular-nums ${theme.dividerClass} ${theme.textMuted}`}>
            {uv.peakHoursText}
          </p>
        </article>

        {/* 3. Dış Mekan & Spor İndeksi */}
        <article
          className={`rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${theme.surfaceClass}`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Activity className={`w-5 h-5 shrink-0 ${theme.textPrimary}`} aria-hidden="true" />
                <h3 className={`font-display text-lg font-semibold ${theme.textPrimary}`}>
                  Dış Mekan &amp; Spor İndeksi
                </h3>
              </div>

              <span
                className={`text-xs font-semibold tabular-nums px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 ${
                  outdoor.score >= 7
                    ? theme.isLightCanvas
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-emerald-400/20 text-emerald-100'
                    : theme.isLightCanvas
                      ? 'bg-slate-900/5 text-slate-800'
                      : 'bg-white/12 text-white'
                }`}
              >
                {outdoor.score}/10 · {outdoor.verdictLabel}
              </span>
            </div>

            <p className={`mt-4 text-sm leading-relaxed ${theme.textSecondary}`}>
              {outdoor.activityAdvice}
            </p>
          </div>

          <div
            className={`mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${theme.dividerClass} ${theme.textMuted}`}
          >
            <span className="tabular-nums">{outdoor.aqiText}</span>
            <span className="tabular-nums">{outdoor.summary}</span>
          </div>
        </article>

        {/* 4. Pratik Yaşam İpuçları */}
        <article
          className={`rounded-3xl p-6 transition-colors duration-300 ${theme.surfaceClass}`}
        >
          <div className="flex items-center gap-2.5 mb-4">
            <Car className={`w-5 h-5 shrink-0 ${theme.textPrimary}`} aria-hidden="true" />
            <h3 className={`font-display text-lg font-semibold ${theme.textPrimary}`}>
              Pratik Yaşam İpuçları
            </h3>
          </div>

          <ul className={`divide-y ${theme.dividerClass}`}>
            {practical.map((tip) => (
              <li key={tip.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <span className={`text-sm font-semibold ${theme.textPrimary}`}>
                    {tip.title}
                  </span>
                  <span
                    className={`text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1 ${
                      tip.isFavorable
                        ? theme.isLightCanvas
                          ? 'text-emerald-700'
                          : 'text-emerald-300'
                        : theme.isLightCanvas
                          ? 'text-amber-700'
                          : 'text-amber-300'
                    }`}
                  >
                    {tip.isFavorable ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {tip.statusLabel}
                  </span>
                </div>
                <p className={`mt-1 text-xs leading-relaxed ${theme.textMuted}`}>
                  {tip.detail}
                </p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
