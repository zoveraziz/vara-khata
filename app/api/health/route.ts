import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

/**
 * Daily Keep-Alive & Database Health Check endpoint.
 * Called automatically by Vercel Cron to keep Supabase Free Tier active 24/7.
 */
export async function GET() {
  try {
    const sb = getSupabase();
    const now = new Date().toISOString();
    const { error } = await sb
      .from('vk_health_pings')
      .upsert({ id: 'primary', last_ping_at: now }, { onConflict: 'id' });

    if (error) {
      return NextResponse.json(
        { ok: false, status: 'db_error', message: error.message, timestamp: now },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      service: 'vara-khata-supabase',
      status: 'healthy',
      timestamp: now,
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, status: 'exception', message: err?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}
