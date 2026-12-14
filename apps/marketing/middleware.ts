import { type NextRequest, NextResponse } from 'next/server';
import { createEdgeClient } from '@kandangi/auth/middleware';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Refreshes the auth token on every request so sessions don't go stale.
    const { supabase, getResponse } = createEdgeClient(request);

    // Use getUser() which always validates the token with the Supabase Auth server.
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        const loginUrl = request.nextUrl.clone();
        loginUrl.pathname = '/auth/login';
        loginUrl.searchParams.set('next', pathname);
        return NextResponse.redirect(loginUrl);
    }

    return getResponse();
}

export const config = {
    // /admin now lives on the admin site, behind its own middleware
    matcher: ['/orders', '/orders/:path*'],
};
