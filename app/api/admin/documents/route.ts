import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { nocache } from '@/lib/nocache';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

const BUCKET = 'lead-documents';

export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('path');

  if (!path) {
    return nocache({ error: 'Missing "path" query parameter' }, 400);
  }

  const { data, error } = await getSupabaseAdmin()
    .storage
    .from(BUCKET)
    .createSignedUrl(path, 3600); // 1 hour expiry

  if (error) {
    return nocache({ error: error.message }, 500);
  }

  return nocache({ signedUrl: data.signedUrl });
}
