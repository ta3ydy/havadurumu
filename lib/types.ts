export interface CityLocation {
  id: string;
  name: string;
  admin1?: string;
  country: string;
  latitude: number;
  longitude: number;
}

export type WeatherCategory = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';

export type WeatherIconKind =
  | 'sun'
  | 'moon'
  | 'cloud-sun'
  | 'cloud-moon'
  | 'cloud'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'storm';

export interface HourlyForecastItem {
  isoTime: string;
  hourLabel: string;
  temperature: number;
  precipitationProbability: number;
  precipitation: number;
  weatherCode: number;
  conditionLabel: string;
  iconKind: WeatherIconKind;
  uvIndex: number;
  windSpeed: number;
  isDay: boolean;
}

export interface DailyForecastItem {
  date: string;
  dayName: string;
  shortDate: string;
  weatherCode: number;
  conditionLabel: string;
  iconKind: WeatherIconKind;
  tempMin: number;
  tempMax: number;
  precipitationProbabilityMax: number;
  precipitationSum: number;
  uvIndexMax: number;
  sunrise: string;
  sunset: string;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  cloudCover: number;
  precipitation: number;
  weatherCode: number;
  conditionLabel: string;
  category: WeatherCategory;
  iconKind: WeatherIconKind;
  isDay: boolean;
  uvIndex: number;
  europeanAqi: number | null;
  aqiLabel: string;
  pm25: number | null;
  observedAt: string;
}

export interface UmbrellaInsight {
  needed: boolean;
  badgeText: string;
  summary: string;
  rainWindowText: string;
  maxProbability: number;
}

export interface UvInsight {
  uvValue: number;
  levelLabel: string;
  spfAdvice: string;
  peakHoursText: string;
  summary: string;
}

export interface OutdoorInsight {
  score: number;
  verdictLabel: string;
  aqiText: string;
  activityAdvice: string;
  summary: string;
}

export interface PracticalTipItem {
  id: 'car-wash' | 'laundry' | 'driving';
  title: string;
  statusLabel: string;
  isFavorable: boolean;
  detail: string;
}

export interface LifestyleInsights {
  umbrella: UmbrellaInsight;
  uv: UvInsight;
  outdoor: OutdoorInsight;
  practical: PracticalTipItem[];
}

export interface WeatherData {
  location: CityLocation;
  timezone: string;
  current: CurrentWeather;
  todayHigh: number;
  todayLow: number;
  dayNightDiff: number;
  hourly24: HourlyForecastItem[];
  hourly48: HourlyForecastItem[];
  daily7: DailyForecastItem[];
  lifestyle: LifestyleInsights;
}

export type OutfitStyle =
  | 'Günlük & Spor'
  | 'Ofis & Klasik'
  | 'Şık & Akşam'
  | 'Outdoor & Seyahat';

export type FitPreference = 'Unisex' | 'Kadın' | 'Erkek';

export interface OutfitRecommendation {
  topAndBottom: string;
  outerwearAndFootwear: string;
  accessoriesAndTip: string;
  stylistNote: string;
  source: 'gemini' | 'fallback';
}
