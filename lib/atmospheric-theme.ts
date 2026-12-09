import type { WeatherCategory } from './types';

export interface AtmosphericTheme {
  id: 'sunny-day' | 'cloudy-day' | 'rain-storm' | 'snow-crisp' | 'starry-night';
  isLightCanvas: boolean;
  bgGradient: string;
  ambientGlow: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  surfaceClass: string;
  surfaceInteractiveClass: string;
  dividerClass: string;
  activeControlClass: string;
  inactiveControlClass: string;
  accentButtonClass: string;
  headerClass: string;
  effect: 'sun' | 'rain' | 'snow' | 'stars' | 'clouds';
}

export function getAtmosphericTheme(
  category: WeatherCategory,
  isDay: boolean
): AtmosphericTheme {
  // Snowy crisp white/glacial theme works both day & night, or dark snowy at night — user asked for "snowy crisp whites"
  if (category === 'snow') {
    return {
      id: 'snow-crisp',
      isLightCanvas: true,
      bgGradient: 'bg-gradient-to-br from-[#dce6f2] via-[#ebf1f8] to-[#f7fafe]',
      ambientGlow:
        'radial-gradient(circle at 75% 15%, rgba(186, 230, 253, 0.55), transparent 55%)',
      textPrimary: 'text-slate-900',
      textSecondary: 'text-slate-700',
      textMuted: 'text-slate-500',
      surfaceClass: 'bg-white/75 backdrop-blur-xl border border-slate-900/10 shadow-sm',
      surfaceInteractiveClass:
        'bg-white/60 hover:bg-white/90 border border-slate-900/10',
      dividerClass: 'border-slate-900/10',
      activeControlClass: 'bg-slate-900 text-white shadow-sm',
      inactiveControlClass:
        'text-slate-700 hover:text-slate-950 hover:bg-slate-900/5',
      accentButtonClass:
        'bg-slate-900 text-white hover:bg-slate-800 shadow-sm',
      headerClass:
        'bg-white/75 backdrop-blur-xl border-b border-slate-900/10',
      effect: 'snow',
    };
  }

  // Starry dark night mode for clear or mild cloudy nights
  if (!isDay && (category === 'clear' || category === 'cloudy')) {
    return {
      id: 'starry-night',
      isLightCanvas: false,
      bgGradient: 'bg-gradient-to-br from-[#060b19] via-[#0d1730] to-[#13203d]',
      ambientGlow:
        'radial-gradient(circle at 80% 15%, rgba(99, 102, 241, 0.16), transparent 50%), radial-gradient(circle at 18% 82%, rgba(56, 189, 248, 0.12), transparent 45%)',
      textPrimary: 'text-slate-50',
      textSecondary: 'text-slate-200',
      textMuted: 'text-slate-400',
      surfaceClass: 'bg-slate-900/60 backdrop-blur-xl border border-white/12',
      surfaceInteractiveClass:
        'bg-white/5 hover:bg-white/12 border border-white/10',
      dividerClass: 'border-white/10',
      activeControlClass: 'bg-sky-400 text-slate-950 font-semibold shadow-sm',
      inactiveControlClass:
        'text-slate-300 hover:text-white hover:bg-white/10',
      accentButtonClass:
        'bg-sky-400 text-slate-950 hover:bg-sky-300 font-semibold shadow-sm',
      headerClass:
        'bg-slate-950/65 backdrop-blur-xl border-b border-white/10',
      effect: 'stars',
    };
  }

  // Rainy or stormy cool slate blues
  if (category === 'rain' || category === 'storm') {
    return {
      id: 'rain-storm',
      isLightCanvas: false,
      bgGradient: 'bg-gradient-to-br from-[#131e2e] via-[#1c2d42] to-[#283f59]',
      ambientGlow:
        'radial-gradient(circle at 25% 15%, rgba(56, 189, 248, 0.16), transparent 55%)',
      textPrimary: 'text-white',
      textSecondary: 'text-slate-200',
      textMuted: 'text-slate-300/80',
      surfaceClass: 'bg-slate-950/42 backdrop-blur-xl border border-white/14',
      surfaceInteractiveClass:
        'bg-white/7 hover:bg-white/14 border border-white/10',
      dividerClass: 'border-white/12',
      activeControlClass: 'bg-white text-slate-900 font-semibold shadow-sm',
      inactiveControlClass:
        'text-slate-200 hover:text-white hover:bg-white/10',
      accentButtonClass:
        'bg-white text-slate-900 hover:bg-slate-100 font-semibold shadow-sm',
      headerClass:
        'bg-slate-950/55 backdrop-blur-xl border-b border-white/12',
      effect: 'rain',
    };
  }

  // Overcast / foggy cool slate
  if (category === 'cloudy' || category === 'fog') {
    return {
      id: 'cloudy-day',
      isLightCanvas: false,
      bgGradient: 'bg-gradient-to-br from-[#28384a] via-[#374a60] to-[#4c627a]',
      ambientGlow:
        'radial-gradient(circle at 70% 18%, rgba(226, 232, 240, 0.16), transparent 55%)',
      textPrimary: 'text-white',
      textSecondary: 'text-slate-100',
      textMuted: 'text-slate-200/80',
      surfaceClass: 'bg-slate-950/32 backdrop-blur-xl border border-white/15',
      surfaceInteractiveClass:
        'bg-white/8 hover:bg-white/16 border border-white/12',
      dividerClass: 'border-white/14',
      activeControlClass: 'bg-white text-slate-900 font-semibold shadow-sm',
      inactiveControlClass:
        'text-slate-100 hover:text-white hover:bg-white/10',
      accentButtonClass:
        'bg-white text-slate-900 hover:bg-slate-100 font-semibold shadow-sm',
      headerClass:
        'bg-slate-950/40 backdrop-blur-xl border-b border-white/12',
      effect: 'clouds',
    };
  }

  // Sunny warm Mediterranean cobalt-azure sky
  return {
    id: 'sunny-day',
    isLightCanvas: false,
    bgGradient: 'bg-gradient-to-br from-[#0f4470] via-[#1b5f94] to-[#267cb3]',
    ambientGlow:
      'radial-gradient(circle at 82% 14%, rgba(253, 224, 71, 0.24), transparent 46%), radial-gradient(circle at 18% 80%, rgba(56, 189, 248, 0.18), transparent 50%)',
    textPrimary: 'text-white',
    textSecondary: 'text-sky-50',
    textMuted: 'text-sky-100/80',
    surfaceClass: 'bg-slate-950/28 backdrop-blur-xl border border-white/16',
    surfaceInteractiveClass:
      'bg-white/10 hover:bg-white/18 border border-white/12',
    dividerClass: 'border-white/15',
    activeControlClass: 'bg-white text-slate-900 font-semibold shadow-sm',
    inactiveControlClass:
      'text-sky-50 hover:text-white hover:bg-white/12',
    accentButtonClass:
      'bg-amber-300 text-slate-950 hover:bg-amber-200 font-semibold shadow-sm',
    headerClass:
      'bg-slate-950/32 backdrop-blur-xl border-b border-white/14',
    effect: 'sun',
  };
}
