const POLLINATIONS_BASE = 'https://image.pollinations.ai/prompt';
const POLLINATIONS_TEXT = 'https://text.pollinations.ai';

export interface ImageGenerationOptions {
  prompt: string;
  width?: number;
  height?: number;
  seed?: number;
  nologo?: boolean;
  enhance?: boolean;
}

export async function generateBackgroundImage(options: ImageGenerationOptions): Promise<string> {
  const {
    prompt,
    width = 1080,
    height = 1080,
    seed = Math.floor(Math.random() * 99999),
    nologo = true,
    enhance = true,
  } = options;

  const encodedPrompt = encodeURIComponent(prompt);
  const params = new URLSearchParams({
    width: width.toString(),
    height: height.toString(),
    seed: seed.toString(),
    nologo: nologo.toString(),
    enhance: enhance.toString(),
    model: 'flux',
  });

  return `${POLLINATIONS_BASE}/${encodedPrompt}?${params.toString()}`;
}

export function buildFestivalImagePrompt(
  festival: string,
  industry: string,
  colors: string[],
  style: string = 'festive',
): string {
  const styleMap: Record<string, string> = {
    festive: 'vibrant festive Indian celebration',
    professional: 'clean professional modern',
    promotional: 'bold promotional advertising',
    emotional: 'warm emotional heartfelt',
    urgent: 'bold urgent attention-grabbing',
  };

  const festivalMap: Record<string, string> = {
    diwali: 'Diwali festival of lights, diyas, rangoli, sparkles, golden glow, deepawali',
    holi: 'Holi festival of colors, colorful powder, flowers, spring',
    eid: 'Eid Mubarak crescent moon stars mosque Islamic celebration',
    christmas: 'Christmas tree decorations snow bells stars festive',
    navratri: 'Navratri Garba dance colorful traditional Gujarat',
    'ganesh-chaturthi': 'Ganesh Chaturthi Lord Ganesha flowers celebration',
    'independence-day': 'Indian Independence Day tricolor flag patriotic',
    'republic-day': 'Indian Republic Day patriotic tricolor flag',
    'teachers-day': 'Teachers Day education books knowledge wisdom',
    'raksha-bandhan': 'Raksha Bandhan rakhi thread siblings love',
    'new-year': 'New Year celebration fireworks confetti gold',
    'admissions-open': 'education books study campus modern school',
    'grand-opening': 'grand opening celebration ribbon cutting ceremony',
    'sale-offer': 'sale discount promotional shopping festive',
    'batch-launch': 'coaching institute education launch new batch',
  };

  const festivalDesc = festivalMap[festival] || `${festival} Indian celebration`;
  const styleDesc = styleMap[style] || 'vibrant festive';

  return `${festivalDesc}, ${styleDesc} background, abstract decorative design, no text, no people faces, soft bokeh, high quality, 4K, stunning visual, warm colors ${colors.join(' ')}, digital art illustration`;
}

export async function generateTextWithPollinations(prompt: string): Promise<string> {
  try {
    const response = await fetch(
      `${POLLINATIONS_TEXT}/${encodeURIComponent(prompt)}?model=openai&seed=${Math.floor(Math.random() * 9999)}`,
      { signal: AbortSignal.timeout(15000) },
    );

    if (!response.ok) throw new Error('Text generation failed');
    return await response.text();
  } catch {
    return '';
  }
}
