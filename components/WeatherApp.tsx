'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { getAtmosphericTheme } from '@/lib/atmospheric-theme';
import type { CityLocation, WeatherData } from '@/lib/types';
import {
  fetchWeatherForLocation,
  MAJOR_TURKISH_CITIES,
  reverseGeocodeCity,
} from '@/lib/weather-api';
import { AiStylistCard } from './AiStylistCard';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { ForecastSection } from './ForecastSection';
import { HeaderAndLocationBar } from './HeaderAndLocationBar';
import { HeroWeatherSection } from './HeroWeatherSection';
import { LifestyleInsightsGrid } from './LifestyleInsightsGrid';

interface WeatherAppProps {
  initialWeather: WeatherData | null;
}

export function WeatherApp({ initialWeather }: WeatherAppProps) {
  const [selectedCity, setSelectedCity] = useState<CityLocation>(
    initialWeather?.location ?? MAJOR_TURKISH_CITIES[0]
  );
  const [weatherData, setWeatherData] = useState<WeatherData | null>(initialWeather);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(!initialWeather);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const loadWeather = useCallback(async (city: CityLocation) => {
    setIsLoadingWeather(true);
    setWeatherError(null);
    try {
      const fresh = await fetchWeatherForLocation(city);
      setWeatherData(fresh);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Hava durumu bilgileri yüklenirken bir hata oluştu.';
      setWeatherError(msg);
    } finally {
      setIsLoadingWeather(false);
    }
  }, []);

  useEffect(() => {
    if (initialWeather) return;
    let cancelled = false;

    const fetchInitial = async () => {
      try {
        const fresh = await fetchWeatherForLocation(MAJOR_TURKISH_CITIES[0]);
        if (!cancelled) {
          setWeatherData(fresh);
          setWeatherError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setWeatherError(
            err instanceof Error
              ? err.message
              : 'Hava durumu bilgileri yüklenirken bir hata oluştu.'
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingWeather(false);
        }
      }
    };

    void fetchInitial();
    return () => {
      cancelled = true;
    };
  }, [initialWeather]);

  const handleSelectCity = (city: CityLocation) => {
    setLocationError(null);
    setSelectedCity(city);
    loadWeather(city);
  };

  const handleUseCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationError(
        'Tarayıcınız konum servisini desteklemiyor. Lütfen arama çubuğundan şehir seçin.'
      );
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const geoCity = await reverseGeocodeCity(latitude, longitude);
          setSelectedCity(geoCity);
          await loadWeather(geoCity);
        } catch {
          setLocationError('Konumunuz için hava durumu alınamadı.');
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        setIsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationError(
            'Konum izni reddedildi. Tarayıcı ayarlarından izin verebilir veya şehir arayabilirsiniz.'
          );
        } else {
          setLocationError(
            'Konumunuz belirlenemedi. Mevcut şehir verileri gösterilmeye devam ediyor.'
          );
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const theme = getAtmosphericTheme(
    weatherData?.current.category ?? 'cloudy',
    weatherData?.current.isDay ?? true
  );

  return (
    <div
      className={`min-h-screen relative transition-colors duration-700 ${theme.bgGradient} ${theme.textPrimary}`}
    >
      <AtmosphericBackdrop theme={theme} />

      <HeaderAndLocationBar
        theme={theme}
        selectedCity={selectedCity}
        onSelectCity={handleSelectCity}
        onUseCurrentLocation={handleUseCurrentLocation}
        isLocating={isLocating}
        locationError={locationError}
      />

      <main className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-16 space-y-8">
        {isLoadingWeather && !weatherData ? (
          <div className="space-y-6" aria-live="polite" aria-busy="true">
            <div className={`rounded-3xl p-8 h-64 animate-pulse ${theme.surfaceClass}`} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className={`lg:col-span-7 rounded-3xl h-72 animate-pulse ${theme.surfaceClass}`} />
              <div className={`lg:col-span-5 rounded-3xl h-72 animate-pulse ${theme.surfaceClass}`} />
            </div>
          </div>
        ) : weatherError && !weatherData ? (
          <div className={`rounded-3xl p-8 text-center space-y-4 ${theme.surfaceClass}`}>
            <h1 className="font-display text-2xl font-bold">Bağlantı Sorunu</h1>
            <p className={`text-sm max-w-md mx-auto ${theme.textSecondary}`}>
              {weatherError}
            </p>
            <button
              type="button"
              onClick={() => loadWeather(selectedCity)}
              className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer ${theme.accentButtonClass}`}
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Tekrar Dene</span>
            </button>
          </div>
        ) : weatherData ? (
          <>
            {weatherError && (
              <div
                role="alert"
                className={`rounded-2xl px-4 py-3 text-sm flex items-center justify-between gap-4 ${theme.surfaceClass}`}
              >
                <span>{weatherError}</span>
                <button
                  type="button"
                  onClick={() => loadWeather(selectedCity)}
                  className="underline font-medium shrink-0 cursor-pointer"
                >
                  Yenile
                </button>
              </div>
            )}

            <div className={isLoadingWeather ? 'opacity-70 transition-opacity' : 'transition-opacity'}>
              <HeroWeatherSection data={weatherData} theme={theme} />
            </div>

            <ForecastSection
              hourly24={weatherData.hourly24}
              daily7={weatherData.daily7}
              theme={theme}
            />

            <AiStylistCard weather={weatherData} theme={theme} />

            <LifestyleInsightsGrid insights={weatherData.lifestyle} theme={theme} />
          </>
        ) : null}
      </main>

      <footer
        className={`relative z-20 border-t py-6 px-4 sm:px-6 text-xs ${theme.dividerClass} ${theme.textMuted}`}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Mevsim · Akıllı Hava Durumu ve Kişisel Kombin Asistanı</span>
          <span>Hava durumu ve hava kalitesi verileri Open-Meteo tarafından sağlanmaktadır.</span>
        </div>
      </footer>
    </div>
  );
}
