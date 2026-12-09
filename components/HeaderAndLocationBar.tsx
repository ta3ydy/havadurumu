'use client';

import { useEffect, useRef, useState } from 'react';
import { LocateFixed, MapPin, Search, X } from 'lucide-react';
import type { AtmosphericTheme } from '@/lib/atmospheric-theme';
import type { CityLocation } from '@/lib/types';
import { MAJOR_TURKISH_CITIES, searchCities } from '@/lib/weather-api';

interface HeaderAndLocationBarProps {
  theme: AtmosphericTheme;
  selectedCity: CityLocation;
  onSelectCity: (city: CityLocation) => void;
  onUseCurrentLocation: () => void;
  isLocating: boolean;
  locationError: string | null;
}

export function HeaderAndLocationBar({
  theme,
  selectedCity,
  onSelectCity,
  onUseCurrentLocation,
  isLocating,
  locationError,
}: HeaderAndLocationBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const cities = await searchCities(trimmed);
        if (!cancelled) {
          setResults(cities);
          setDropdownOpen(true);
        }
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setIsSearching(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleChooseSearchResult = (city: CityLocation) => {
    onSelectCity(city);
    setQuery('');
    setResults([]);
    setDropdownOpen(false);
  };

  return (
    <>
      {/* 3-Zone Top Bar Contract */}
      <header className={`sticky top-0 z-40 transition-colors duration-300 ${theme.headerClass}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#anlik-durum"
            className={`font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 ${theme.textPrimary}`}
          >
            Mevsim
          </a>

          <nav
            aria-label="Ana Bölümler"
            className={`hidden md:flex items-center gap-6 text-sm font-medium ${theme.textSecondary}`}
          >
            <a
              href="#anlik-durum"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Anlık Durum
            </a>
            <a
              href="#tahminler"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Saatlik &amp; Haftalık
            </a>
            <a
              href="#ai-stilist"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              AI Stilist
            </a>
            <a
              href="#yasam-ipuclari"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Yaşam İpuçları
            </a>
          </nav>

          <button
            type="button"
            onClick={onUseCurrentLocation}
            disabled={isLocating}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm inline-flex items-center gap-2 transition-all duration-150 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${theme.accentButtonClass}`}
          >
            <LocateFixed
              className={`w-4 h-4 ${isLocating ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isLocating ? 'Konum Alınıyor...' : 'Konumumu Kullan'}</span>
          </button>
        </div>
      </header>

      {/* Location Search & Quick-Select Cities Bar */}
      <section
        aria-label="Şehir Seçimi ve Arama"
        className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-2"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
          {/* Live City Search */}
          <div ref={searchContainerRef} className="relative w-full lg:max-w-sm">
            <div
              className={`flex items-center gap-2.5 px-3.5 min-h-[44px] rounded-xl transition-colors ${theme.surfaceClass}`}
            >
              <Search className={`w-4 h-4 shrink-0 ${theme.textMuted}`} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (val.trim().length >= 2) {
                    setDropdownOpen(true);
                  } else {
                    setResults([]);
                    setIsSearching(false);
                    setDropdownOpen(false);
                  }
                }}
                onFocus={() => {
                  if (results.length > 0) setDropdownOpen(true);
                }}
                placeholder="Şehir ara (örn. İstanbul, Londra, Tokyo)..."
                aria-label="Şehir ara"
                className={`w-full bg-transparent text-sm focus:outline-none ${theme.textPrimary} ${
                  theme.isLightCanvas ? 'placeholder:text-slate-500' : 'placeholder:text-white/55'
                }`}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setResults([]);
                    setDropdownOpen(false);
                  }}
                  aria-label="Aramayı temizle"
                  className={`p-1 rounded-lg hover:bg-black/10 cursor-pointer ${theme.textMuted}`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {dropdownOpen && (query.trim().length >= 2 || isSearching) && (
              <div
                className={`absolute left-0 right-0 mt-2 rounded-xl overflow-hidden shadow-xl z-50 ${
                  theme.isLightCanvas
                    ? 'bg-white border border-slate-200 text-slate-900'
                    : 'bg-slate-900/95 backdrop-blur-xl border border-white/15 text-white'
                }`}
              >
                {isSearching ? (
                  <div className="px-4 py-3 text-sm opacity-75">Şehirler aranıyor...</div>
                ) : results.length === 0 ? (
                  <div className="px-4 py-3 text-sm opacity-75">
                    &ldquo;{query}&rdquo; için eşleşen şehir bulunamadı.
                  </div>
                ) : (
                  <ul role="listbox" aria-label="Arama sonuçları">
                    {results.map((city) => (
                      <li key={city.id}>
                        <button
                          type="button"
                          onClick={() => handleChooseSearchResult(city)}
                          className={`w-full text-left px-4 py-3 text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            theme.isLightCanvas
                              ? 'hover:bg-slate-100 border-b border-slate-100 last:border-b-0'
                              : 'hover:bg-white/10 border-b border-white/10 last:border-b-0'
                          }`}
                        >
                          <span className="flex items-center gap-2 font-medium truncate">
                            <MapPin className="w-4 h-4 shrink-0 opacity-70" aria-hidden="true" />
                            <span className="truncate">{city.name}</span>
                          </span>
                          <span className="text-xs opacity-70 whitespace-nowrap shrink-0">
                            {[city.admin1, city.country].filter(Boolean).join(', ')}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Quick-Select Major Turkish Cities */}
          <div
            role="group"
            aria-label="Hızlı Şehir Seçimi"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 timeline-scroll"
          >
            {MAJOR_TURKISH_CITIES.map((city) => {
              const isActive =
                selectedCity.name.toLowerCase() === city.name.toLowerCase() &&
                Math.abs(selectedCity.latitude - city.latitude) < 0.25;

              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onSelectCity(city)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    isActive
                      ? theme.activeControlClass
                      : `${theme.surfaceInteractiveClass} ${theme.textSecondary}`
                  }`}
                >
                  {city.name}
                </button>
              );
            })}
          </div>
        </div>

        {locationError && (
          <p
            role="status"
            className={`mt-2.5 text-xs sm:text-sm px-3.5 py-2 rounded-xl ${
              theme.isLightCanvas
                ? 'bg-amber-100 text-amber-900 border border-amber-200'
                : 'bg-amber-500/20 text-amber-100 border border-amber-300/25'
            }`}
          >
            {locationError}
          </p>
        )}
      </section>
    </>
  );
}
