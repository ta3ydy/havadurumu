import type { WeatherCategory, WeatherIconKind } from './types';

export interface WeatherCodeInfo {
  label: string;
  category: WeatherCategory;
  iconKind: WeatherIconKind;
}

export function getTurkishWeatherInfo(code: number, isDay: boolean): WeatherCodeInfo {
  switch (code) {
    case 0:
      return {
        label: isDay ? 'Açık ve Güneşli' : 'Açık Gece',
        category: 'clear',
        iconKind: isDay ? 'sun' : 'moon',
      };
    case 1:
      return {
        label: isDay ? 'Az Bulutlu' : 'Az Bulutlu Gece',
        category: 'clear',
        iconKind: isDay ? 'cloud-sun' : 'cloud-moon',
      };
    case 2:
      return {
        label: 'Parçalı Bulutlu',
        category: 'cloudy',
        iconKind: isDay ? 'cloud-sun' : 'cloud-moon',
      };
    case 3:
      return {
        label: 'Çok Bulutlu',
        category: 'cloudy',
        iconKind: 'cloud',
      };
    case 45:
      return {
        label: 'Sisli',
        category: 'fog',
        iconKind: 'fog',
      };
    case 48:
      return {
        label: 'Kırağılı Sis',
        category: 'fog',
        iconKind: 'fog',
      };
    case 51:
      return {
        label: 'Hafif Çiseleme',
        category: 'rain',
        iconKind: 'drizzle',
      };
    case 53:
      return {
        label: 'Çiseleme',
        category: 'rain',
        iconKind: 'drizzle',
      };
    case 55:
      return {
        label: 'Yoğun Çiseleme',
        category: 'rain',
        iconKind: 'drizzle',
      };
    case 56:
    case 57:
      return {
        label: 'Dondurucu Çiseleme',
        category: 'snow',
        iconKind: 'drizzle',
      };
    case 61:
      return {
        label: 'Hafif Yağmurlu',
        category: 'rain',
        iconKind: 'rain',
      };
    case 63:
      return {
        label: 'Yağmurlu',
        category: 'rain',
        iconKind: 'rain',
      };
    case 65:
      return {
        label: 'Şiddetli Yağmur',
        category: 'rain',
        iconKind: 'rain',
      };
    case 66:
    case 67:
      return {
        label: 'Dondurucu Yağmur',
        category: 'snow',
        iconKind: 'rain',
      };
    case 71:
      return {
        label: 'Hafif Kar Yağışlı',
        category: 'snow',
        iconKind: 'snow',
      };
    case 73:
      return {
        label: 'Kar Yağışlı',
        category: 'snow',
        iconKind: 'snow',
      };
    case 75:
      return {
        label: 'Yoğun Kar Yağışlı',
        category: 'snow',
        iconKind: 'snow',
      };
    case 77:
      return {
        label: 'Kar Tanecikli',
        category: 'snow',
        iconKind: 'snow',
      };
    case 80:
      return {
        label: 'Hafif Sağanak Yağışlı',
        category: 'rain',
        iconKind: 'rain',
      };
    case 81:
      return {
        label: 'Sağanak Yağışlı',
        category: 'rain',
        iconKind: 'rain',
      };
    case 82:
      return {
        label: 'Şiddetli Sağanak',
        category: 'storm',
        iconKind: 'rain',
      };
    case 85:
    case 86:
      return {
        label: 'Kar Sağanağı',
        category: 'snow',
        iconKind: 'snow',
      };
    case 95:
      return {
        label: 'Gök Gürültülü Fırtına',
        category: 'storm',
        iconKind: 'storm',
      };
    case 96:
    case 99:
      return {
        label: 'Dolu ve Fırtına',
        category: 'storm',
        iconKind: 'storm',
      };
    default:
      return {
        label: 'Değişken Bulutlu',
        category: 'cloudy',
        iconKind: 'cloud',
      };
  }
}

export function getWindDirectionTurkish(degrees: number): string {
  const dirs = [
    'Kuzey (Yıldız)',
    'Kuzeydoğu (Poyraz)',
    'Doğu (Gündoğusu)',
    'Güneydoğu (Keşişleme)',
    'Güney (Kıble)',
    'Güneybatı (Lodos)',
    'Batı (Günbatısı)',
    'Kuzeybatı (Karayel)',
  ];
  const index = Math.round(((degrees % 360) / 45)) % 8;
  return dirs[index];
}

export function getAqiTurkishLabel(aqi: number | null): string {
  if (aqi === null || Number.isNaN(aqi)) return 'Veri Yok';
  if (aqi <= 20) return 'Çok İyi';
  if (aqi <= 40) return 'İyi';
  if (aqi <= 60) return 'Orta';
  if (aqi <= 80) return 'Hassas';
  if (aqi <= 100) return 'Kötü';
  return 'Çok Kötü';
}
