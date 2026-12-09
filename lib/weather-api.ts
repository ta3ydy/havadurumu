import { computeLifestyleInsights } from './lifestyle-engine';
import type {
  CityLocation,
  CurrentWeather,
  DailyForecastItem,
  HourlyForecastItem,
  WeatherData,
} from './types';
import { getAqiTurkishLabel, getTurkishWeatherInfo } from './weather-codes';

export const MAJOR_TURKISH_CITIES: CityLocation[] = [
  {
    id: 'istanbul',
    name: 'İstanbul',
    admin1: 'Marmara',
    country: 'Türkiye',
    latitude: 41.0082,
    longitude: 28.9784,
  },
  {
    id: 'ankara',
    name: 'Ankara',
    admin1: 'İç Anadolu',
    country: 'Türkiye',
    latitude: 39.9334,
    longitude: 32.8597,
  },
  {
    id: 'izmir',
    name: 'İzmir',
    admin1: 'Ege',
    country: 'Türkiye',
    latitude: 38.4237,
    longitude: 27.1428,
  },
  {
    id: 'antalya',
    name: 'Antalya',
    admin1: 'Akdeniz',
    country: 'Türkiye',
    latitude: 36.8969,
    longitude: 30.7133,
  },
  {
    id: 'bursa',
    name: 'Bursa',
    admin1: 'Marmara',
    country: 'Türkiye',
    latitude: 40.1885,
    longitude: 29.061,
  },
  {
    id: 'denizli',
    name: 'Denizli',
    admin1: 'Ege',
    country: 'Türkiye',
    latitude: 37.7765,
    longitude: 29.0864,
  },
];

const TURKISH_DAYS = [
  'Pazar',
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
  'Cumartesi',
];

const TURKISH_MONTHS = [
  'Oca',
  'Şub',
  'Mar',
  'Nis',
  'May',
  'Haz',
  'Tem',
  'Ağu',
  'Eyl',
  'Eki',
  'Kas',
  'Ara',
];

function formatTurkishDayName(dateStr: string, index: number): { dayName: string; shortDate: string } {
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  const shortDate = `${day} ${TURKISH_MONTHS[month - 1] ?? ''}`;
  if (index === 0) return { dayName: 'Bugün', shortDate };
  if (index === 1) return { dayName: 'Yarın', shortDate };
  return {
    dayName: TURKISH_DAYS[d.getDay()] ?? dateStr,
    shortDate,
  };
}

function extractHourLabel(isoTime: string): string {
  const parts = isoTime.split('T');
  return parts[1]?.slice(0, 5) ?? '00:00';
}

interface OpenMeteoForecastResponse {
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    cloud_cover: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    precipitation: number[];
    weather_code: number[];
    uv_index: number[];
    is_day: number[];
    wind_speed_10m: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
    precipitation_probability_max: number[];
    precipitation_sum: number[];
  };
}

interface OpenMeteoAqiResponse {
  current?: {
    european_aqi?: number | null;
    pm2_5?: number | null;
    uv_index?: number | null;
  };
}

export async function fetchWeatherForLocation(location: CityLocation): Promise<WeatherData> {
  const forecastParams = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m',
    hourly:
      'temperature_2m,precipitation_probability,precipitation,weather_code,uv_index,is_day,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,precipitation_sum',
    timezone: 'auto',
    forecast_days: '7',
  });

  const aqiParams = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'european_aqi,pm2_5,uv_index',
    timezone: 'auto',
  });

  const [forecastRes, aqiRes] = await Promise.all([
    fetch(`https://api.open-meteo.com/v1/forecast?${forecastParams.toString()}`, {
      cache: 'no-store',
    }),
    fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${aqiParams.toString()}`, {
      cache: 'no-store',
    }).catch(() => null),
  ]);

  if (!forecastRes.ok) {
    throw new Error('Hava durumu verileri alınamadı. Lütfen daha sonra tekrar deneyin.');
  }

  const forecast = (await forecastRes.json()) as OpenMeteoForecastResponse;
  let aqiData: OpenMeteoAqiResponse | null = null;
  if (aqiRes && aqiRes.ok) {
    aqiData = (await aqiRes.json()) as OpenMeteoAqiResponse;
  }

  const isDay = forecast.current.is_day === 1;
  const currentInfo = getTurkishWeatherInfo(forecast.current.weather_code, isDay);

  // Find current hour index inside hourly.time
  const currentHourPrefix = forecast.current.time.slice(0, 13);
  let startIdx = forecast.hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIdx === -1) startIdx = 0;

  const currentUv =
    aqiData?.current?.uv_index ?? forecast.hourly.uv_index[startIdx] ?? 0;
  const europeanAqi = aqiData?.current?.european_aqi ?? null;

  const current: CurrentWeather = {
    temperature: forecast.current.temperature_2m,
    apparentTemperature: forecast.current.apparent_temperature,
    humidity: forecast.current.relative_humidity_2m,
    windSpeed: forecast.current.wind_speed_10m,
    windDirection: forecast.current.wind_direction_10m,
    cloudCover: forecast.current.cloud_cover,
    precipitation: forecast.current.precipitation,
    weatherCode: forecast.current.weather_code,
    conditionLabel: currentInfo.label,
    category: currentInfo.category,
    iconKind: currentInfo.iconKind,
    isDay,
    uvIndex: Math.round(currentUv * 10) / 10,
    europeanAqi,
    aqiLabel: getAqiTurkishLabel(europeanAqi),
    pm25: aqiData?.current?.pm2_5 ?? null,
    observedAt: forecast.current.time,
  };

  const buildHourlySlice = (count: number): HourlyForecastItem[] => {
    const items: HourlyForecastItem[] = [];
    const end = Math.min(forecast.hourly.time.length, startIdx + count);
    for (let i = startIdx; i < end; i++) {
      const hIsDay = (forecast.hourly.is_day[i] ?? 1) === 1;
      const code = forecast.hourly.weather_code[i] ?? 0;
      const info = getTurkishWeatherInfo(code, hIsDay);
      items.push({
        isoTime: forecast.hourly.time[i],
        hourLabel: i === startIdx ? 'Şimdi' : extractHourLabel(forecast.hourly.time[i]),
        temperature: forecast.hourly.temperature_2m[i],
        precipitationProbability: forecast.hourly.precipitation_probability[i] ?? 0,
        precipitation: forecast.hourly.precipitation[i] ?? 0,
        weatherCode: code,
        conditionLabel: info.label,
        iconKind: info.iconKind,
        uvIndex: forecast.hourly.uv_index[i] ?? 0,
        windSpeed: forecast.hourly.wind_speed_10m[i] ?? 0,
        isDay: hIsDay,
      });
    }
    return items;
  };

  const hourly24 = buildHourlySlice(24);
  const hourly48 = buildHourlySlice(48);

  const daily7: DailyForecastItem[] = forecast.daily.time.map((dateStr, idx) => {
    const code = forecast.daily.weather_code[idx] ?? 0;
    const info = getTurkishWeatherInfo(code, true);
    const { dayName, shortDate } = formatTurkishDayName(dateStr, idx);
    return {
      date: dateStr,
      dayName,
      shortDate,
      weatherCode: code,
      conditionLabel: info.label,
      iconKind: info.iconKind,
      tempMin: forecast.daily.temperature_2m_min[idx],
      tempMax: forecast.daily.temperature_2m_max[idx],
      precipitationProbabilityMax: forecast.daily.precipitation_probability_max[idx] ?? 0,
      precipitationSum: forecast.daily.precipitation_sum[idx] ?? 0,
      uvIndexMax: forecast.daily.uv_index_max[idx] ?? 0,
      sunrise: extractHourLabel(forecast.daily.sunrise[idx] ?? ''),
      sunset: extractHourLabel(forecast.daily.sunset[idx] ?? ''),
    };
  });

  const todayHigh = daily7[0]?.tempMax ?? current.temperature;
  const todayLow = daily7[0]?.tempMin ?? current.temperature;
  const dayNightDiff = Math.round(Math.abs(todayHigh - todayLow));

  const lifestyle = computeLifestyleInsights(current, hourly24, hourly48, daily7);

  return {
    location,
    timezone: forecast.timezone,
    current,
    todayHigh,
    todayLow,
    dayNightDiff,
    hourly24,
    hourly48,
    daily7,
    lifestyle,
  };
}

interface GeocodingResultItem {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export async function searchCities(query: string): Promise<CityLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const params = new URLSearchParams({
    name: trimmed,
    count: '6',
    language: 'tr',
    format: 'json',
  });

  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
  if (!res.ok) return [];

  const data = (await res.json()) as { results?: GeocodingResultItem[] };
  if (!data.results) return [];

  return data.results.map((item) => ({
    id: `${item.id}-${item.latitude.toFixed(2)}`,
    name: item.name,
    admin1: item.admin1,
    country: item.country ?? '',
    latitude: item.latitude,
    longitude: item.longitude,
  }));
}

export async function reverseGeocodeCity(lat: number, lon: number): Promise<CityLocation> {
  try {
    const params = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      localityLanguage: 'tr',
    });
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?${params.toString()}`
    );
    if (res.ok) {
      const data = (await res.json()) as {
        city?: string;
        locality?: string;
        principalSubdivision?: string;
        countryName?: string;
      };
      const name = data.city || data.locality || data.principalSubdivision || 'Konumunuz';
      return {
        id: `geo-${lat.toFixed(2)}-${lon.toFixed(2)}`,
        name,
        admin1: data.principalSubdivision,
        country: data.countryName || 'Türkiye',
        latitude: lat,
        longitude: lon,
      };
    }
  } catch {
    // Graceful fallback below
  }

  return {
    id: `geo-${lat.toFixed(2)}-${lon.toFixed(2)}`,
    name: 'Mevcut Konum',
    country: 'Konum Servisi',
    latitude: lat,
    longitude: lon,
  };
}
