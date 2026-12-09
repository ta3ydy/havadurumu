'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Footprints, Layers, RefreshCw, Shirt, Watch } from 'lucide-react';
import type { AtmosphericTheme } from '@/lib/atmospheric-theme';
import { buildRuleBasedOutfit, type StylistPayload } from '@/lib/outfit-fallback';
import type {
  FitPreference,
  OutfitRecommendation,
  OutfitStyle,
  WeatherData,
} from '@/lib/types';

interface AiStylistCardProps {
  weather: WeatherData;
  theme: AtmosphericTheme;
}

const STYLES: OutfitStyle[] = [
  'Günlük & Spor',
  'Ofis & Klasik',
  'Şık & Akşam',
  'Outdoor & Seyahat',
];

const FITS: FitPreference[] = ['Unisex', 'Kadın', 'Erkek'];

export function AiStylistCard({ weather, theme }: AiStylistCardProps) {
  const [selectedStyle, setSelectedStyle] = useState<OutfitStyle>('Günlük & Spor');
  const [selectedFit, setSelectedFit] = useState<FitPreference>('Unisex');
  const [recommendation, setRecommendation] = useState<OutfitRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [requestVersion, setRequestVersion] = useState<number>(0);
  const abortRef = useRef<AbortController | null>(null);

  const city = weather.location.name;
  const locationId = weather.location.id;
  const observedAt = weather.current.observedAt;
  const temperature = weather.current.temperature;
  const apparentTemperature = weather.current.apparentTemperature;
  const windSpeed = weather.current.windSpeed;
  const conditionLabel = weather.current.conditionLabel;
  const uvIndex = weather.current.uvIndex;
  const dayNightDiff = weather.dayNightDiff;

  const rainProbability = useMemo(() => {
    return weather.hourly24
      .slice(0, 12)
      .reduce((max, h) => Math.max(max, h.precipitationProbability), 0);
  }, [weather.hourly24]);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const payload: StylistPayload = {
      city,
      temperature,
      apparentTemperature,
      windSpeed,
      rainProbability,
      dayNightDiff,
      conditionLabel,
      uvIndex,
      style: selectedStyle,
      fit: selectedFit,
    };

    const run = async () => {
      await Promise.resolve();
      if (controller.signal.aborted) return;
      setIsLoading(true);

      try {
        const res = await fetch('/api/stylist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error('Stil önerisi alınamadı.');
        }

        const data = (await res.json()) as OutfitRecommendation;
        if (!controller.signal.aborted) {
          setRecommendation(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setRecommendation(buildRuleBasedOutfit(payload));
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void run();

    return () => {
      controller.abort();
    };
  }, [
    locationId,
    observedAt,
    city,
    temperature,
    apparentTemperature,
    windSpeed,
    rainProbability,
    dayNightDiff,
    conditionLabel,
    uvIndex,
    selectedStyle,
    selectedFit,
    requestVersion,
  ]);

  const handleStyleSelect = (style: OutfitStyle) => {
    setSelectedStyle(style);
  };

  const handleFitSelect = (fit: FitPreference) => {
    setSelectedFit(fit);
  };

  const handleManualGenerate = () => {
    setRequestVersion((v) => v + 1);
  };

  return (
    <motion.section
      id="ai-stilist"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-3xl p-6 sm:p-8 transition-colors duration-300 ${theme.surfaceClass}`}
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-current/10">
        <div>
          <div className={`flex flex-wrap items-center gap-2 text-xs font-medium ${theme.textMuted}`}>
            <span>{city}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {Math.round(temperature)}°C (Hissedilen {Math.round(apparentTemperature)}°C)
            </span>
            {dayNightDiff >= 10 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  Gece-gündüz farkı {dayNightDiff}°C
                </span>
              </>
            )}
          </div>

          <h2 className={`font-display text-2xl sm:text-3xl font-bold mt-1.5 ${theme.textPrimary}`}>
            AI Stilist: Tarzına Göre Kombin Önerisi
          </h2>
        </div>

        <button
          type="button"
          onClick={handleManualGenerate}
          disabled={isLoading}
          className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${theme.accentButtonClass}`}
        >
          <RefreshCw
            className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{isLoading ? 'Kombinin Hazırlanıyor...' : 'Kombinimi Oluştur'}</span>
        </button>
      </div>

      {/* Interactive Style & Fit Controls */}
      <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className={`text-xs font-medium block ${theme.textMuted}`}>
            Tarz &amp; Ortam Seçimi
          </span>
          <div
            role="group"
            aria-label="Tarz seçimi"
            className="flex flex-wrap items-center gap-2"
          >
            {STYLES.map((style) => {
              const active = selectedStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => handleStyleSelect(style)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    active
                      ? theme.activeControlClass
                      : `${theme.surfaceInteractiveClass} ${theme.textSecondary}`
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className={`text-xs font-medium block ${theme.textMuted}`}>
            Kalıp Tercihi
          </span>
          <div
            role="group"
            aria-label="Kalıp tercihi"
            className={`inline-flex items-center gap-1 p-1 rounded-xl ${
              theme.isLightCanvas ? 'bg-slate-900/5' : 'bg-white/10'
            }`}
          >
            {FITS.map((fit) => {
              const active = selectedFit === fit;
              return (
                <button
                  key={fit}
                  type="button"
                  onClick={() => handleFitSelect(fit)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    active ? theme.activeControlClass : theme.inactiveControlClass
                  }`}
                >
                  {fit}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Loading Skeleton or Structured 3-Part Outfit Advice */}
      {isLoading ? (
        <div aria-live="polite" aria-busy="true" className="pt-2 space-y-4">
          <p className={`text-sm font-medium ${theme.textSecondary}`}>
            Kombinin hazırlanıyor...
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className={`p-5 rounded-2xl border ${theme.dividerClass} ${
                  theme.isLightCanvas ? 'bg-slate-900/5' : 'bg-white/5'
                }`}
              >
                <div className="h-4 w-32 rounded bg-current opacity-15 animate-pulse mb-3" />
                <div className="h-3.5 w-full rounded bg-current opacity-10 animate-pulse mb-2" />
                <div className="h-3.5 w-4/5 rounded bg-current opacity-10 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      ) : recommendation ? (
        <div className="pt-2 space-y-5">
          <div
            className={`grid grid-cols-1 md:grid-cols-3 border rounded-2xl overflow-hidden ${theme.dividerClass}`}
          >
            {/* 1. Üst & Alt Giyim */}
            <div className={`p-5 border-b md:border-b-0 md:border-r ${theme.dividerClass}`}>
              <div className={`flex items-center gap-2 text-sm font-semibold ${theme.textPrimary}`}>
                <Shirt className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                <h3>Üst &amp; Alt Giyim</h3>
              </div>
              <p className={`mt-2.5 text-sm leading-relaxed ${theme.textSecondary}`}>
                {recommendation.topAndBottom}
              </p>
            </div>

            {/* 2. Dış Giyim & Ayakkabı */}
            <div className={`p-5 border-b md:border-b-0 md:border-r ${theme.dividerClass}`}>
              <div className={`flex items-center gap-2 text-sm font-semibold ${theme.textPrimary}`}>
                <Footprints className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                <h3>Dış Giyim &amp; Ayakkabı</h3>
              </div>
              <p className={`mt-2.5 text-sm leading-relaxed ${theme.textSecondary}`}>
                {recommendation.outerwearAndFootwear}
              </p>
            </div>

            {/* 3. Aksesuar & İpucu */}
            <div className="p-5">
              <div className={`flex items-center gap-2 text-sm font-semibold ${theme.textPrimary}`}>
                <Watch className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                <h3>Aksesuar &amp; İpucu</h3>
              </div>
              <p className={`mt-2.5 text-sm leading-relaxed ${theme.textSecondary}`}>
                {recommendation.accessoriesAndTip}
              </p>
            </div>
          </div>

          <div
            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm ${theme.textMuted}`}
          >
            <p>{recommendation.stylistNote}</p>
            <span className="whitespace-nowrap shrink-0">
              {recommendation.source === 'gemini'
                ? 'Gemini AI Stilist tarafından oluşturuldu'
                : 'Akıllı stil motoru tarafından oluşturuldu'}
            </span>
          </div>
        </div>
      ) : null}
    </motion.section>
  );
}
