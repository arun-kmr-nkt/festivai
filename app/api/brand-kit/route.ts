import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data, error } = await supabase
      .from('brand_kits')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error) throw error;

    return NextResponse.json({ brandKit: data ?? null });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch brand kit' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();

    const upsertData = {
      user_id: user.id,
      business_name: (body.businessName as string) || '',
      tagline: body.tagline as string | null ?? null,
      primary_color: (body.primaryColor as string) || '#FF6B35',
      secondary_color: (body.secondaryColor as string) || '#FFD700',
      accent_color: (body.accentColor as string) || '#C0392B',
      logo_url: body.logoUrl as string | null ?? null,
      font_heading: (body.fontHeading as string) || 'Poppins',
      font_body: (body.fontBody as string) || 'Open Sans',
      phone: body.phone as string | null ?? null,
      email: body.email as string | null ?? null,
      address: body.address as string | null ?? null,
      website: body.website as string | null ?? null,
      instagram_handle: body.instagramHandle as string | null ?? null,
      facebook_handle: body.facebookHandle as string | null ?? null,
      whatsapp_number: body.whatsappNumber as string | null ?? null,
    };

    const { data, error } = await supabase
      .from('brand_kits')
      .upsert(upsertData, { onConflict: 'user_id' })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ brandKit: data });
  } catch {
    return NextResponse.json({ error: 'Failed to save brand kit' }, { status: 500 });
  }
}
