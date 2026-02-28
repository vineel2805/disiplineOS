import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware - No authentication required
 * All routes are accessible without login
 */
export function middleware(request: NextRequest) {
  // Allow all requests through without authentication
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
