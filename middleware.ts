import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
    const token = await getToken({
        req: request,
        secret: process.env.JWT_SECRET,
    })

    const { pathname } = request.nextUrl

    if (pathname.includes('/api/auth') || token) {
        return NextResponse.next()
    }

    if (!token && pathname !== '/login') {
        return NextResponse.redirect(new URL('/login', 'http://127.0.0.1:3000'))
    }
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
