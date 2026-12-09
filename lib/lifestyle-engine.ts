import type {
  CurrentWeather,
  DailyForecastItem,
  HourlyForecastItem,
  LifestyleInsights,
  PracticalTipItem,
} from './types';

function formatHourRanges(hours: HourlyForecastItem[]): string {
  if (hours.length === 0) return '';
  const labels = hours.map((h) => h.hourLabel);
  if (labels.length === 1) return `${labels[0]} civarında`;
  if (labels.length <= 3) return `${labels.join(', ')} saatlerinde`;
  return `${labels[0]} – ${labels[labels.length - 1]} aralığında`;
}

export function computeLifestyleInsights(
  current: CurrentWeather,
  hourly24: HourlyForecastItem[],
  hourly48: HourlyForecastItem[],
  daily7: DailyForecastItem[]
): LifestyleInsights {
  // 1. Şemsiye & Yağış Durumu
  const rainyHours = hourly24.filter(
    (h) => h.precipitationProbability >= 40 || h.precipitation >= 0.3
  );
  const maxRainProb = hourly24.reduce(
    (max, h) => Math.max(max, h.precipitationProbability),
    0
  );
  const rainNow = current.precipitation > 0.1 || current.category === 'rain' || current.category === 'storm';
  const umbrellaNeeded = rainNow || rainyHours.length > 0 || maxRainProb >= 45;

  const rainWindowText = rainNow
    ? 'Şu an yağış görülüyor; ıslanmamak için hazırlıklı çıkın.'
    : rainyHours.length > 0
      ? `${formatHourRanges(rainyHours)} yağış ihtimali %${maxRainProb} seviyesine çıkıyor.`
      : `Önümüzdeki 24 saat boyunca belirgin bir yağış beklenmiyor (en yüksek %${maxRainProb}).`;

  const umbrella = {
    needed: umbrellaNeeded,
    badgeText: umbrellaNeeded ? 'Şemsiyeni Al' : 'Gerek Yok',
    summary: umbrellaNeeded
      ? 'Gün içinde yağış geçişleri olası. Katlanabilir bir şemsiye veya su geçirmez dış katman günü kurtarır.'
      : 'Hava açık veya kuru seyredecek; yanınızda şemsiye taşımanıza gerek yok.',
    rainWindowText,
    maxProbability: maxRainProb,
  };

  // 2. Güneş & Cilt Koruması (UV)
  const todayUvMax = Math.max(
    current.uvIndex,
    daily7[0]?.uvIndexMax ?? 0,
    ...hourly24.map((h) => h.uvIndex)
  );
  const roundedUv = Math.round(todayUvMax * 10) / 10;

  let uvLevel = 'Düşük';
  let spfAdvice = 'Günlük nemlendirici yeterli (SPF 15 opsiyonel)';
  let uvSummary = 'UV ışınımı düşük seviyede; hassas ciltler dışında ek güneş koruması gerekmez.';

  if (roundedUv >= 11) {
    uvLevel = 'Aşırı';
    spfAdvice = 'SPF 50+ güneş kremi, şapka ve UV400 gözlük zorunlu';
    uvSummary = 'Güneş ışınları çok dik ve yoğun. Öğle saatlerinde doğrudan güneşten kaçının.';
  } else if (roundedUv >= 8) {
    uvLevel = 'Çok Yüksek';
    spfAdvice = 'SPF 50+ koruyucu ve UV filtreli güneş gözlüğü';
    uvSummary = 'Kısa sürede güneş yanığı oluşabilir; 2 saatte bir koruyucu yenilemek faydalı olur.';
  } else if (roundedUv >= 6) {
    uvLevel = 'Yüksek';
    spfAdvice = 'SPF 30–50 güneş kremi ve güneş gözlüğü';
    uvSummary = 'Öğle saatlerinde gölgede kalmaya özen gösterin ve açık ten bölgelerini koruyun.';
  } else if (roundedUv >= 3) {
    uvLevel = 'Orta';
    spfAdvice = 'SPF 30 güneş kremi önerilir';
    uvSummary = 'Açık havada 30 dakikadan fazla kalacaksanız yüz ve el bölgesine koruyucu uygulayın.';
  }

  const peakUvHours = hourly24.filter((h) => h.uvIndex >= 3);
  const peakHoursText =
    peakUvHours.length > 0
      ? `Etkin saatler: ${peakUvHours[0].hourLabel} – ${peakUvHours[peakUvHours.length - 1].hourLabel}`
      : 'Gün boyu düşük UV ışınımı';

  const uv = {
    uvValue: roundedUv,
    levelLabel: uvLevel,
    spfAdvice,
    peakHoursText,
    summary: uvSummary,
  };

  // 3. Dış Mekan & Spor İndeksi
  let score = 9.5;
  if (current.apparentTemperature < 0 || current.apparentTemperature > 35) score -= 3.5;
  else if (current.apparentTemperature < 7 || current.apparentTemperature > 30) score -= 1.8;
  else if (current.apparentTemperature >= 14 && current.apparentTemperature <= 24) score += 0.5;

  if (current.windSpeed >= 40) score -= 3;
  else if (current.windSpeed >= 25) score -= 1.5;

  if (rainNow) score -= 3.5;
  else if (maxRainProb >= 50) score -= 1.5;

  if (current.europeanAqi !== null) {
    if (current.europeanAqi > 80) score -= 2.5;
    else if (current.europeanAqi > 50) score -= 1.2;
  }

  const clampedScore = Math.max(1, Math.min(10, Math.round(score)));
  const verdictLabel =
    clampedScore >= 8
      ? 'Mükemmel'
      : clampedScore >= 6
        ? 'Uygun'
        : clampedScore >= 4
          ? 'Orta'
          : 'Zorlu';

  const aqiText =
    current.europeanAqi !== null
      ? `Hava Kalitesi: ${Math.round(current.europeanAqi)} (${current.aqiLabel})`
      : 'Hava Kalitesi: Ölçüm Bekleniyor';

  let activityAdvice = 'Koşu, tempolu yürüyüş ve açık hava bisikleti için oldukça elverişli.';
  if (clampedScore < 4) {
    activityAdvice = 'Hava şartları dış mekan antrenmanını zorlaştırıyor; kapalı salon egzersizi tercih edin.';
  } else if (clampedScore < 6) {
    activityAdvice = 'Kısa yürüyüşler yapılabilir; rüzgâr ve yağışa karşı nefes alan rüzgârlık giyin.';
  } else if (clampedScore < 8) {
    activityAdvice = 'Tempolu yürüyüş ve hafif koşu için ideal; katmanlı spor kıyafeti seçin.';
  }

  const outdoor = {
    score: clampedScore,
    verdictLabel,
    aqiText,
    activityAdvice,
    summary: `${Math.round(current.windSpeed)} km/s rüzgâr ve ${Math.round(current.apparentTemperature)}°C hissedilen sıcaklık ile dış mekan aktivite puanı ${clampedScore}/10.`,
  };

  // 4. Pratik Yaşam İpuçları (Araç Yıkama, Çamaşır Kurutma, Sürüş & Buzlanma)
  const rain48Max = hourly48.reduce((max, h) => Math.max(max, h.precipitationProbability), 0);
  const rain48Total = hourly48.reduce((sum, h) => sum + h.precipitation, 0);
  const carWashFavorable = rain48Max < 35 && rain48Total < 1;

  const carWashTip: PracticalTipItem = {
    id: 'car-wash',
    title: 'Araç Yıkama İndeksi',
    statusLabel: carWashFavorable ? 'Uygun' : 'Ertele',
    isFavorable: carWashFavorable,
    detail: carWashFavorable
      ? 'Önümüzdeki 48 saatte yağış beklenmiyor; aracınız temiz kalacaktır.'
      : `Önümüzdeki 48 saat içinde %${rain48Max} yağış ihtimali var; yıkamayı ertelemek mantıklı.`,
  };

  const next8Hours = hourly24.slice(0, 8);
  const next8Rain = next8Hours.some((h) => h.precipitationProbability >= 35 || h.precipitation > 0.2);
  const laundryFavorable = !next8Rain && current.humidity < 78 && current.temperature >= 10;

  const laundryTip: PracticalTipItem = {
    id: 'laundry',
    title: 'Çamaşır Kurutma',
    statusLabel: laundryFavorable ? 'Açık Hava Uygun' : 'İç Mekan Önerilir',
    isFavorable: laundryFavorable,
    detail: laundryFavorable
      ? `%${current.humidity} nem ve ${Math.round(current.windSpeed)} km/s rüzgâr ile balkonda rahatça kurur.`
      : next8Rain
        ? 'Yakın saatlerde yağış riski nedeniyle çamaşırları iç mekanda kurutun.'
        : `Nem oranı (%${current.humidity}) veya serin hava kuruma süresini uzatabilir.`,
  };

  const todayMin = daily7[0]?.tempMin ?? current.temperature;
  const hasFrostRisk = todayMin <= 2 || current.temperature <= 2;
  const hasFog = current.category === 'fog';
  const hasHighWind = current.windSpeed >= 42;
  const hasHeavyRain = current.category === 'storm' || current.precipitation >= 2;
  const drivingSafe = !hasFrostRisk && !hasFog && !hasHighWind && !hasHeavyRain;

  const drivingDetail = hasFrostRisk
    ? `Gece ve sabah saatlerinde en düşük ${Math.round(todayMin)}°C ile gizli buzlanma riski bulunuyor.`
    : hasFog
      ? 'Sis nedeniyle görüş mesafesi düşebilir; sis farlarını ve takip mesafesini koruyun.'
      : hasHeavyRain || hasHighWind
        ? 'Kaygan zemin ve sert yan rüzgârlara karşı hızınızı düşürün.'
        : 'Görüş mesafesi açık, yol koşulları güvenli görünüyor.';

  const drivingTip: PracticalTipItem = {
    id: 'driving',
    title: 'Sürüş & Yol Durumu',
    statusLabel: drivingSafe ? 'Yollar Açık' : 'Dikkatli Olun',
    isFavorable: drivingSafe,
    detail: drivingDetail,
  };

  return {
    umbrella,
    uv,
    outdoor,
    practical: [carWashTip, laundryTip, drivingTip],
  };
}
