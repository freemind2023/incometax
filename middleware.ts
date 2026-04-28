import { NextResponse, type NextRequest } from 'next/server'

// No-op middleware — auth is handled by (portal)/layout.tsx server component
export function middleware(_request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: [],
}
