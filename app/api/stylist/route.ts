import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { buildRuleBasedOutfit, type StylistPayload } from '@/lib/outfit-fallback';
import type { OutfitRecommendation } from '@/lib/types';

export async function POST(req: NextRequest) {
  let payload: StylistPayload;

  try {
    payload = (await req.json()) as StylistPayload;
  } catch {
    return NextResponse.json(
      { error: 'Geçersiz istek verisi.' },
      { status: 400 }
    );
  }

  if (!payload || !payload.city || typeof payload.temperature !== 'number') {
    return NextResponse.json(
      { error: 'Eksik hava durumu bilgisi.' },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'MY_GEMINI_API_KEY') {
    const fallback = buildRuleBasedOutfit(payload);
    return NextResponse.json(fallback);
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const prompt = `Aşağıdaki gerçek zamanlı hava durumu verilerine ve kullanıcının tarz tercihine göre tamamen doğal, akıcı ve arkadaşça bir Türkçe ile kişisel kombin önerisi oluştur:

Şehir: ${payload.city}
Mevcut Sıcaklık: ${Math.round(payload.temperature)}°C
Hissedilen Sıcaklık: ${Math.round(payload.apparentTemperature)}°C
Hava Durumu: ${payload.conditionLabel}
Rüzgâr Hızı: ${Math.round(payload.windSpeed)} km/s
Yağış İhtimali: %${Math.round(payload.rainProbability)}
UV İndeksi: ${payload.uvIndex}
Gece-Gündüz Sıcaklık Farkı: ${Math.round(payload.dayNightDiff)}°C
Seçilen Stil: ${payload.style}
Kalıp / Tercih: ${payload.fit}

Kurallar:
1. "topAndBottom": Seçilen stile ve hava sıcaklığına uygun net üst ve alt giyim parçaları öner (kumaş/doku detaylarıyla, 1-2 cümle).
2. "outerwearAndFootwear": Rüzgâr ve yağış ihtimalini göz önüne alarak dış giyim (kaban, trençkot, ceket vb.) ve ayakkabı seçimi öner (1-2 cümle).
3. "accessoriesAndTip": Güneş gözlüğü, şemsiye, atkı önerisi ver. Eğer gece-gündüz sıcaklık farkı 10°C veya üzerindeyse mutlaka katmanlı (soğan usulü) giyinme tavsiyesi ekle (1-2 cümle).
4. "stylistNote": Kısa, samimi 1 cümlelik stilist özeti yaz.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Sen modern, zevkli ve pratik bir Türk moda stilistisin. Cevapların her zaman doğal, sıcak ve uygulanabilir Türkçe olur; gereksiz İngilizce terimler veya klişeler kullanmazsın.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topAndBottom: {
              type: Type.STRING,
              description: 'Üst ve alt giyim önerisi (Türkçe)',
            },
            outerwearAndFootwear: {
              type: Type.STRING,
              description: 'Dış giyim ve ayakkabı önerisi (Türkçe)',
            },
            accessoriesAndTip: {
              type: Type.STRING,
              description: 'Aksesuar ve katmanlı giyinme ipucu (Türkçe)',
            },
            stylistNote: {
              type: Type.STRING,
              description: 'Kısa samimi stilist özeti (Türkçe)',
            },
          },
          required: [
            'topAndBottom',
            'outerwearAndFootwear',
            'accessoriesAndTip',
            'stylistNote',
          ],
        },
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      return NextResponse.json(buildRuleBasedOutfit(payload));
    }

    const parsed = JSON.parse(rawText) as Omit<OutfitRecommendation, 'source'>;
    if (!parsed.topAndBottom || !parsed.outerwearAndFootwear || !parsed.accessoriesAndTip) {
      return NextResponse.json(buildRuleBasedOutfit(payload));
    }

    const result: OutfitRecommendation = {
      topAndBottom: parsed.topAndBottom,
      outerwearAndFootwear: parsed.outerwearAndFootwear,
      accessoriesAndTip: parsed.accessoriesAndTip,
      stylistNote:
        parsed.stylistNote ||
        `${payload.city} için ${payload.style.toLowerCase()} tarzında bugüne özel kombin.`,
      source: 'gemini',
    };

    return NextResponse.json(result);
  } catch (err) {
    console.warn('Gemini stylist fallback triggered:', err);
    const fallback = buildRuleBasedOutfit(payload);
    return NextResponse.json(fallback);
  }
}
