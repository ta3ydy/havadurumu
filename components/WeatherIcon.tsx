'use client';

import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import type { WeatherIconKind } from '@/lib/types';

interface WeatherIconProps {
  kind: WeatherIconKind;
  className?: string;
  isLightCanvas?: boolean;
}

export function WeatherIcon({
  kind,
  className = 'w-6 h-6',
  isLightCanvas = false,
}: WeatherIconProps) {
  switch (kind) {
    case 'sun':
      return <Sun className={`${className} text-amber-300`} aria-hidden="true" />;
    case 'moon':
      return <Moon className={`${className} text-indigo-200`} aria-hidden="true" />;
    case 'cloud-sun':
      return <CloudSun className={`${className} text-amber-200`} aria-hidden="true" />;
    case 'cloud-moon':
      return <CloudMoon className={`${className} text-sky-200`} aria-hidden="true" />;
    case 'cloud':
      return (
        <Cloud
          className={`${className} ${isLightCanvas ? 'text-slate-600' : 'text-slate-200'}`}
          aria-hidden="true"
        />
      );
    case 'fog':
      return (
        <CloudFog
          className={`${className} ${isLightCanvas ? 'text-slate-500' : 'text-slate-300'}`}
          aria-hidden="true"
        />
      );
    case 'drizzle':
      return <CloudDrizzle className={`${className} text-sky-300`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-sky-300`} aria-hidden="true" />;
    case 'snow':
      return (
        <CloudSnow
          className={`${className} ${isLightCanvas ? 'text-sky-600' : 'text-sky-100'}`}
          aria-hidden="true"
        />
      );
    case 'storm':
      return <CloudLightning className={`${className} text-amber-300`} aria-hidden="true" />;
    default:
      return <Cloud className={`${className} text-slate-200`} aria-hidden="true" />;
  }
}
