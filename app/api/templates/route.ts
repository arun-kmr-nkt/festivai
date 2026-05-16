import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);

    const category = searchParams.get('category');
    const festival = searchParams.get('festival');
    const industry = searchParams.get('industry');
    const trending = searchParams.get('trending');
    const limit = parseInt(searchParams.get('limit') ?? '20');

    let query = supabase
      .from('templates')
      .select('*')
      .order('usage_count', { ascending: false })
      .limit(limit);

    if (category) query = query.eq('category', category);
    if (festival) query = query.eq('festival', festival);
    if (industry) query = query.eq('industry', industry);
    if (trending === 'true') query = query.eq('is_trending', true);

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json({ templates: data || [] });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 });
  }
}
