import type { FitPreference, OutfitRecommendation, OutfitStyle } from './types';

export interface StylistPayload {
  city: string;
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  rainProbability: number;
  dayNightDiff: number;
  conditionLabel: string;
  uvIndex: number;
  style: OutfitStyle;
  fit: FitPreference;
}

export function buildRuleBasedOutfit(input: StylistPayload): OutfitRecommendation {
  const {
    city,
    apparentTemperature: feels,
    windSpeed,
    rainProbability,
    dayNightDiff,
    uvIndex,
    style,
    fit,
  } = input;

  const isCold = feels < 8;
  const isCool = feels >= 8 && feels < 16;
  const isMild = feels >= 16 && feels < 23;
  const isWarm = feels >= 23;
  const isRainy = rainProbability >= 45;
  const isWindy = windSpeed >= 24;
  const needsLayering = dayNightDiff >= 10;

  let topAndBottom = '';
  let outerwearAndFootwear = '';

  if (style === 'Günlük & Spor') {
    if (isCold) {
      topAndBottom =
        fit === 'Kadın'
          ? 'İçi polarlı oversize sweatshirt ve yüksek bel kalın pamuklu eşofman altı veya termal tayt.'
          : fit === 'Erkek'
            ? 'Kalın dokulu kapüşonlu sweatshirt altına termal içlik destekli jogger pantolon.'
            : 'Nefes alan uzun kollu tişört üzerine kalın şardonlu sweatshirt ve rahat kesim eşofman altı.';
      outerwearAndFootwear = isRainy
        ? 'Su itici şişme mont ve kaymaz tabanlı su geçirmez sneaker veya bilekli spor bot.'
        : 'Rüzgâr kesen hafif şişme mont ve kalın tabanlı günlük sneaker.';
    } else if (isCool) {
      topAndBottom =
        fit === 'Kadın'
          ? 'Pamuklu basic tişört üzerine fermuarlı triko hırka ve rahat kesim mom jean.'
          : fit === 'Erkek'
            ? 'Dokulu waffle tişört üzerine hafif sweatshirt ve düz kesim koyu denim pantolon.'
            : 'Yumuşak pamuklu tişört, üzerine ince sweatshirt ve konforlu straight-fit jean.';
      outerwearAndFootwear = isRainy
        ? 'Su geçirmez kapüşonlu yağmurluk/softshell ceket ve su itici günlük sneaker.'
        : isWindy
          ? 'Rüzgâr geçirmeyen bomber ceket veya rüzgârlık ile yürüyüş dostu sneaker.'
          : 'Mevsimlik kot ceket veya hafif kapitone yelek ile rahat tabanlı sneaker.';
    } else if (isMild) {
      topAndBottom =
        fit === 'Kadın'
          ? 'Nefes alan koton gömlek veya ince triko bluz ile yüksek bel keten karışımlı pantolon.'
          : fit === 'Erkek'
            ? 'Kaliteli pamuklu polo veya bisiklet yaka tişört ile hafif chino pantolon.'
            : 'Nefes alan pamuklu tişört ve hafif dokulu chino veya rahat kesim jean.';
      outerwearAndFootwear = isRainy
        ? 'Yanınızda ince katlanabilir yağmurluk bulundurun; tabanı ıslak zemine uygun sneaker giyin.'
        : 'Akşam serinliği için ince bir overshirt gömlek ceket ve hafif kanvas veya deri sneaker.';
    } else {
      topAndBottom =
        fit === 'Kadın'
          ? 'Terletmeyen ince keten tişört veya askılı bluz ile bol kesim viskon ya da keten şort/pantolon.'
          : fit === 'Erkek'
            ? 'Hafif pamuklu veya keten kısa kollu tişört ile nefes alan bermuda şort veya ince chino.'
            : 'Açık renkli, %100 pamuk veya keten nefes alan tişört ve hafif dokulu şort/pantolon.';
      outerwearAndFootwear = isRainy
        ? 'Dış giyime gerek yok; sadece ani yaz sağanağına karşı ince yağmurluk ve çabuk kuruyan sandalet/sneaker.'
        : 'Ekstra dış katmana gerek yok; file detaylı nefes alan spor ayakkabı veya minimalist deri terlik.';
    }
  } else if (style === 'Ofis & Klasik') {
    if (isCold) {
      topAndBottom =
        fit === 'Kadın'
          ? 'İnce yün balıkçı yaka triko ve bilek boy kalın kumaş sigaret pantolon veya midi kalem etek.'
          : fit === 'Erkek'
            ? 'Poplin gömlek üzerine ince merinos yün V yaka kazak ve yün karışımlı klasik pantolon.'
            : 'Yumuşak merinos triko kazak ve düzenli kesim ütülü kumaş pantolon.';
      outerwearAndFootwear = isRainy
        ? 'Su itici uzun kaşe kaban veya astarlı trençkot ile su geçirmez deri Chelsea bot.'
        : 'Klasik kesim yün palto ve cilalı deri loafer veya bilek bot.';
    } else if (isCool) {
      topAndBottom =
        fit === 'Kadın'
          ? 'Saten veya krep dokulu gömlek ve yüksek bel pileli kumaş pantolon.'
          : fit === 'Erkek'
            ? 'Düğmeli Oxford gömlek üzerine ince triko süveter ve koyu lacivert chino.'
            : 'Nefes alan poplin gömlek ve tok duruşlu klasik kesim chino/kumaş pantolon.';
      outerwearAndFootwear = isRainy
        ? 'Klasik bej veya lacivert trençkot ve kauçuk tabanlı deri makosen veya Chelsea bot.'
        : 'Yapılı bir blazer ceket veya hafif trençkot ile temiz hatlı deri loafer/derby ayakkabı.';
    } else if (isMild) {
      topAndBottom =
        fit === 'Kadın'
          ? 'Hafif viskon gömlek ve dökümlü palazzo kumaş pantolon.'
          : fit === 'Erkek'
            ? 'İnce pamuklu gömlek ve nefes alan açık gri veya taş rengi chino.'
            : 'Kırışmaya dayanıklı pamuk-keten gömlek ve modern kesim kumaş pantolon.';
      outerwearAndFootwear = isRainy
        ? 'İnce su itici gabardin trençkot ve kapalı burun deri loafer.'
        : 'Astara sahip olmayan hafif keten/pamuk blazer ve şık loafer veya minimalist deri sneaker.';
    } else {
      topAndBottom =
        fit === 'Kadın'
          ? 'Kolsuz veya kısa kollu ipek karışımlı bluz ve ince keten yüksek bel pantolon.'
          : fit === 'Erkek'
            ? 'Nefes alan kısa ya da kıvrılmış kollu keten gömlek ve ince yazlık chino pantolon.'
            : 'Serin tutan ince keten gömlek ve açık tonlu nefes alan kumaş pantolon.';
      outerwearAndFootwear =
        'Ofis içi klima serinliği için hafif bir blazer ceket yanınızda olsun; ayakta mokasen veya nefes alan deri loafer.';
    }
  } else if (style === 'Şık & Akşam') {
    if (isCold) {
      topAndBottom =
        fit === 'Kadın'
          ? 'Fitilli triko midi elbise veya saten bluz ile koyu tonlu yüksek bel deri/kumaş pantolon.'
          : fit === 'Erkek'
            ? 'Siyah ince balıkçı yaka triko ve antrasit dokulu takım veya koyu slim pantolon.'
            : 'Siyah veya derin bordo ince triko üst ve kesimi net koyu renk kumaş pantolon.';
      outerwearAndFootwear = isRainy
        ? 'Uzun kruvaze kaşe kaban ve suya dayanıklı siyah deri topuklu bot veya Chelsea bot.'
        : 'Şık kruvaze yün kaban ve zarif siyah deri bot veya Oxford ayakkabı.';
    } else if (isCool) {
      topAndBottom =
        fit === 'Kadın'
          ? 'Zarif kesim saten midi etek ile ince kaşmir/viskon bluz veya tek parça tulum.'
          : fit === 'Erkek'
            ? 'Siyah veya gece mavisi dokulu gömlek ve koyu tonlu keskin hatlı pantolon.'
            : 'Tek renk (monokrom) şık gömlek veya ince triko ve net kesimli koyu pantolon.';
      outerwearAndFootwear = isRainy
        ? 'Suya dayanıklı siyah trençkot ve kapalı deri stilettolar veya parlak deri Chelsea bot.'
        : 'Omuzlara atılabilecek keskin kesimli blazer veya deri ceket ve şık loafer/topuklu ayakkabı.';
    } else {
      topAndBottom =
        fit === 'Kadın'
          ? 'Akışkan dokulu midi elbise veya ipek askılı üst ile dökümlü pantolon.'
          : fit === 'Erkek'
            ? 'Hafif keten-ipek karışımlı koyu gömlek ve yazlık kesim koyu pantolon.'
            : 'Hafif parlak dokulu dökümlü gömlek/elbise ve sade siluetli akşam kombini.';
      outerwearAndFootwear =
        'Gece esintisine karşı ince bir şal veya hafif keten ceket; ayakta zarif bantlı sandalet veya süet loafer.';
    }
  } else {
    // Outdoor & Seyahat
    if (isCold) {
      topAndBottom =
        'Termal nefes alan iç katman, üzerine fermuarlı polar orta katman ve rüzgâr dirençli esnek trekking pantolonu.';
      outerwearAndFootwear = isRainy
        ? 'Membranlı su ve rüzgâr geçirmez hardshell mont ve su geçirmez Gore-Tex tabanlı yürüyüş botu.'
        : 'Hafif ama ısı yalıtımlı kaz tüyü/sentetik dolgu mont ve bilek destekli arazi ayakkabısı.';
    } else if (isCool) {
      topAndBottom =
        'Nemi dışarı atan sentetik/merinos tişört, ince fermuarlı polar ve çabuk kuruyan kargo/outdoor pantolon.';
      outerwearAndFootwear = isRainy
        ? 'Dikiş bantlı su geçirmez yağmurluk ceket ve ıslak zeminde kaymayan Vibram tabanlı yürüyüş ayakkabısı.'
        : 'Nefes alan rüzgâr kesici softshell ceket ve uzun yürüyüşlere uygun yastıklamalı trail ayakkabı.';
    } else {
      topAndBottom =
        'UV korumalı nefes alan teknik tişört ve fermuar cepli hafif, çabuk kuruyan seyahat pantolonu veya şort.';
      outerwearAndFootwear = isRainy
        ? 'Çantada az yer kaplayan katlanabilir yağmurluk ve suya dayanıklı hafif yürüyüş sneaker’ı.'
        : 'Rüzgâra karşı ultra hafif rüzgârlık yelek ve nefes alan uzun yol yürüyüş ayakkabısı.';
    }
  }

  const accessoryParts: string[] = [];
  if (isRainy) {
    accessoryParts.push('Kompakt rüzgâra dayanıklı şemsiye mutlaka yanınızda olsun');
  }
  if (uvIndex >= 4 && !isRainy) {
    accessoryParts.push('UV400 filtreli güneş gözlüğü ve hafif şapka ekleyin');
  }
  if (isCold || isWindy) {
    accessoryParts.push('Boyun ve enseyi koruyacak hafif bir atkı/buff rüzgâr etkisini azaltır');
  }
  if (needsLayering) {
    accessoryParts.push(
      `Gündüz ile gece arasında ${dayNightDiff}°C sıcaklık farkı var; kolayca çıkarıp giyebileceğiniz "soğan usulü" katmanlı giyinmeye dikkat edin`
    );
  }
  if (accessoryParts.length === 0) {
    accessoryParts.push(
      'Gün boyu konfor için sade bir saat, hafif bez/sırt çantası ve yedek ince bir üst yeterlidir'
    );
  }

  const stylistNote = `${city} için ${Math.round(input.temperature)}°C (hissedilen ${Math.round(feels)}°C) hava şartlarında ${style.toLowerCase()} tarzına uygun dengeli ve konforlu bir görünüm.`;

  return {
    topAndBottom,
    outerwearAndFootwear,
    accessoriesAndTip: accessoryParts.join('. ') + '.',
    stylistNote,
    source: 'fallback',
  };
}
