import { type NextRequest, NextResponse } from 'next/server';
import { createEdgeClient } from '@kandangi/auth/middleware';
import { ADMIN_LEVEL_ROLES, type UserRole } from '@kandangi/core/constants/roles';

const BLOCKED_BOTS = ['Bytespider', 'SemrushBot', 'AhrefsBot', 'MJ12bot', 'DotBot'];

// Reachable without a session, otherwise signing in would be impossible
const PUBLIC_PATHS = ['/login', '/auth/callback'];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const ua = request.headers.get('user-agent') ?? '';

    if (BLOCKED_BOTS.some(bot => ua.includes(bot))) {
        return new NextResponse('Forbidden', { status: 403 });
    }

    if (PUBLIC_PATHS.some(p => pathname === p || pathname.startsWith(`${p}/`))) {
        return NextResponse.next();
    }

    const { supabase, getResponse } = createEdgeClient(request);

    // getUser(), not getSession() — validates the token with the Auth server
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        // API callers get a status code, not a redirect to the login HTML
        if (pathname.startsWith('/api/')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const url = request.nextUrl.clone();
        url.pathname = '/login';
        url.search = `?next=${encodeURIComponent(pathname + request.nextUrl.search)}`;
        return NextResponse.redirect(url);
    }

    // Staff role is checked here, before any admin page is served
    const { data } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    const role = (data?.role ?? null) as UserRole | null;

    if (!role || !ADMIN_LEVEL_ROLES.includes(role)) {
        if (pathname.startsWith('/api/')) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }
        const url = request.nextUrl.clone();
        url.pathname = '/login';
        url.search = '?error=forbidden';
        return NextResponse.redirect(url);
    }

    return getResponse();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|txt)$).*)',
    ],
};
