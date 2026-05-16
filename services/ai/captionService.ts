import type { GenerateRequest, GeneratedContent } from '@/types';
import { FESTIVALS, INDUSTRIES } from '@/lib/constants';

const OPENROUTER_API = 'https://openrouter.ai/api/v1/chat/completions';

function buildCaptionPrompt(request: GenerateRequest): string {
  const festival = FESTIVALS.find((f) => f.id === request.festival);
  const industry = INDUSTRIES.find((i) => i.id === request.industry);

  const toneMap = {
    festive: 'joyful, celebratory, warm',
    professional: 'formal, trustworthy, authoritative',
    promotional: 'exciting, persuasive, benefit-focused',
    emotional: 'heartfelt, touching, personal',
    urgent: 'urgent, time-limited, action-driving',
  };

  const languageMap = {
    english: 'English',
    hindi: 'Hindi (Devanagari script)',
    hinglish: 'Hinglish (mix of Hindi and English, casual)',
  };

  return `You are a professional Indian marketing copywriter specializing in festival creatives.

Create marketing copy for:
- Festival: ${festival?.name || request.festival} ${festival?.emoji || ''}
- Business: ${request.businessName}
- Industry: ${industry?.name || request.industry}
- Tone: ${toneMap[request.tone] || request.tone}
- Language: ${languageMap[request.language] || request.language}
- Custom message: ${request.message || 'Use a relevant festival message'}

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "headline": "Main attention-grabbing headline (max 8 words)",
  "subheadline": "Supporting line (max 12 words)",
  "bodyText": "Main promotional body text (2-3 sentences)",
  "ctaText": "Call-to-action button text (max 5 words)",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
  "imagePrompt": "Detailed prompt for background image generation (50 words, no people, no text in image)",
  "suggestedColors": ["#color1", "#color2", "#color3"],
  "emojiSet": ["emoji1", "emoji2", "emoji3"]
}`;
}

function getFallbackContent(request: GenerateRequest): GeneratedContent {
  const festival = FESTIVALS.find((f) => f.id === request.festival);
  const industry = INDUSTRIES.find((i) => i.id === request.industry);

  const fallbacks: Record<string, Partial<GeneratedContent>> = {
    diwali: {
      headline: `${request.businessName} wishes you Happy Diwali!`,
      subheadline: 'May this festival bring joy and prosperity',
      bodyText: `Wishing all our valued customers a very Happy Diwali! May the festival of lights illuminate your life with happiness, success, and abundance. From the entire team at ${request.businessName}.`,
      ctaText: 'Visit Us Today',
      hashtags: ['#HappyDiwali', '#Diwali2024', '#FestivalOfLights', '#Celebration', `#${request.businessName.replace(/\s+/g, '')}`],
    },
    holi: {
      headline: `Happy Holi from ${request.businessName}!`,
      subheadline: 'Spread colors of joy and happiness',
      bodyText: `May the vibrant colors of Holi fill your life with joy and happiness! Wishing you and your family a very colorful and joyful Holi from all of us at ${request.businessName}.`,
      ctaText: 'Celebrate With Us',
      hashtags: ['#HappyHoli', '#Holi2024', '#ColorsFestival', '#HoliCelebration', `#${request.businessName.replace(/\s+/g, '')}`],
    },
    'admissions-open': {
      headline: 'Admissions Open!',
      subheadline: `Enroll now at ${request.businessName}`,
      bodyText: `Secure your child's future with quality education. Limited seats available! Join ${request.businessName} for the best learning experience. Enroll today and take the first step towards success.`,
      ctaText: 'Enroll Now',
      hashtags: ['#AdmissionsOpen', '#Enrollment2024', '#Education', '#SchoolAdmissions', `#${request.businessName.replace(/\s+/g, '')}`],
    },
    'sale-offer': {
      headline: 'Mega Sale — Don\'t Miss Out!',
      subheadline: `Exclusive offers at ${request.businessName}`,
      bodyText: `Amazing deals and discounts await you! Visit ${request.businessName} for the best offers of the season. Limited time only — grab your favorites before they run out!`,
      ctaText: 'Shop Now',
      hashtags: ['#MegaSale', '#SpecialOffer', '#Discount', '#LimitedTime', `#${request.businessName.replace(/\s+/g, '')}`],
    },
  };

  const base = fallbacks[request.festival] || {
    headline: `${festival?.name || 'Festival'} Greetings from ${request.businessName}!`,
    subheadline: `Your trusted ${industry?.name || 'business'} partner`,
    bodyText: `Wishing you and your family a wonderful ${festival?.name || 'festival'}! Thank you for your continued trust and support. ${request.businessName} is always here to serve you.`,
    ctaText: 'Contact Us',
    hashtags: [
      `#Happy${(festival?.name || 'Festival').replace(/\s+/g, '')}`,
      `#${request.businessName.replace(/\s+/g, '')}`,
      `#${(industry?.name || 'Business').replace(/\s+/g, '')}`,
      '#India',
      '#Celebration',
    ],
  };

  return {
    headline: base.headline ?? `Happy ${festival?.name}!`,
    subheadline: base.subheadline,
    bodyText: base.bodyText ?? '',
    ctaText: base.ctaText ?? 'Learn More',
    hashtags: base.hashtags ?? [],
    imagePrompt: `${festival?.name || request.festival} celebration background, decorative festive elements, no text, abstract bokeh, ${(festival?.colors || ['#FF6B35', '#FFD700']).join(' ')}`,
    suggestedColors: festival?.colors?.slice(0, 3) ?? ['#FF6B35', '#FFD700', '#C0392B'],
    emojiSet: [festival?.emoji ?? '🎉', '✨', '🎊'],
  };
}

export async function generateContent(request: GenerateRequest): Promise<GeneratedContent> {
  // Try OpenRouter (free models) first
  if (process.env.OPENROUTER_API_KEY) {
    try {
      const response = await fetch(OPENROUTER_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'https://festivai.vercel.app',
          'X-Title': 'FestivaAI',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.1-8b-instruct:free',
          messages: [{ role: 'user', content: buildCaptionPrompt(request) }],
          max_tokens: 600,
          temperature: 0.8,
        }),
        signal: AbortSignal.timeout(20000),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.choices?.[0]?.message?.content ?? '';
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return {
            headline: parsed.headline ?? '',
            subheadline: parsed.subheadline,
            bodyText: parsed.bodyText ?? '',
            ctaText: parsed.ctaText ?? 'Learn More',
            hashtags: parsed.hashtags ?? [],
            imagePrompt: parsed.imagePrompt ?? '',
            suggestedColors: parsed.suggestedColors ?? ['#FF6B35', '#FFD700'],
            emojiSet: parsed.emojiSet ?? ['🎉'],
          };
        }
      }
    } catch {
      // Fall through to fallback
    }
  }

  // Fallback: use Pollinations text generation (free, no key)
  try {
    const { generateTextWithPollinations } = await import('./pollinationsService');
    const text = await generateTextWithPollinations(buildCaptionPrompt(request));
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        headline: parsed.headline ?? '',
        subheadline: parsed.subheadline,
        bodyText: parsed.bodyText ?? '',
        ctaText: parsed.ctaText ?? 'Learn More',
        hashtags: parsed.hashtags ?? [],
        imagePrompt: parsed.imagePrompt ?? '',
        suggestedColors: parsed.suggestedColors ?? ['#FF6B35', '#FFD700'],
        emojiSet: parsed.emojiSet ?? ['🎉'],
      };
    }
  } catch {
    // Fall through to static fallback
  }

  return getFallbackContent(request);
}
