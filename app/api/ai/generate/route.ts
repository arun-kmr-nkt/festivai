import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateContent } from '@/services/ai/captionService';
import { generateBackgroundImage, buildFestivalImagePrompt } from '@/services/ai/pollinationsService';
import { FESTIVALS, DAILY_FREE_LIMIT } from '@/lib/constants';
import type { GenerateRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check daily generation limit
    const { data: profile } = await supabase
      .from('profiles')
      .select('generations_used, generations_limit, plan')
      .eq('id', user.id)
      .single();

    type ProfileRow = { generations_used: number; generations_limit: number; plan: string } | null;
    const p = profile as ProfileRow;

    const limit = p?.generations_limit ?? DAILY_FREE_LIMIT;
    const used = p?.generations_used ?? 0;

    if (used >= limit) {
      return NextResponse.json(
        { error: `Daily limit of ${limit} generations reached. Come back tomorrow!` },
        { status: 429 },
      );
    }

    const body: GenerateRequest = await request.json();

    if (!body.festival || !body.industry || !body.businessName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Generate AI content
    const content = await generateContent(body);

    // Build background image URL (free Pollinations AI)
    const festival = FESTIVALS.find((f) => f.id === body.festival);
    const imagePrompt = content.imagePrompt || buildFestivalImagePrompt(
      body.festival,
      body.industry,
      festival?.colors ?? ['#FF6B35', '#FFD700'],
      body.tone,
    );

    const backgroundImageUrl = await generateBackgroundImage({
      prompt: imagePrompt,
      width: body.canvasSize?.width ?? 1080,
      height: body.canvasSize?.height ?? 1080,
    });

    // Increment usage counter
    await supabase
      .from('profiles')
      .update({ generations_used: used + 1 } as { generations_used: number })
      .eq('id', user.id);

    return NextResponse.json({
      content: { ...content, backgroundImageUrl },
      usageRemaining: limit - used - 1,
    });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json({ error: 'Generation failed. Please try again.' }, { status: 500 });
  }
}
