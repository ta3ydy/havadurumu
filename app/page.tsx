import { WeatherApp } from '@/components/WeatherApp';
import { fetchWeatherForLocation, MAJOR_TURKISH_CITIES } from '@/lib/weather-api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let initialWeather = null;
  try {
    initialWeather = await fetchWeatherForLocation(MAJOR_TURKISH_CITIES[0]);
  } catch {
    initialWeather = null;
  }

  return <WeatherApp initialWeather={initialWeather} />;
}
