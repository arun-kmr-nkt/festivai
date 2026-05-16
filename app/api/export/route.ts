import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { projectId, format } = await request.json() as { projectId?: string; format?: string };

    if (projectId) {
      await supabase
        .from('projects')
        .update({ updated_at: new Date().toISOString() } as { updated_at: string })
        .eq('id', projectId)
        .eq('user_id', user.id);
    }

    return NextResponse.json({ success: true, format });
  } catch {
    return NextResponse.json({ error: 'Export tracking failed' }, { status: 500 });
  }
}
