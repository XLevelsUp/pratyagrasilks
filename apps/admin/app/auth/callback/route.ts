import { createClient } from '@kandangi/auth/server';
import { safeRedirectPath } from '@kandangi/core/utils/safe-redirect';
import { NextResponse } from 'next/server';

// Google sign-in for staff; the admin URL must be in Supabase Auth → Redirect URLs
export async function GET(request: Request) {
    const requestUrl = new URL(request.url);
    const code = requestUrl.searchParams.get('code');
    const next = safeRedirectPath(requestUrl.searchParams.get('next'), '/admin');

    if (code) {
        const supabase = createClient();
        await supabase.auth.exchangeCodeForSession(code);
    }

    return NextResponse.redirect(new URL(next, requestUrl.origin));
}
