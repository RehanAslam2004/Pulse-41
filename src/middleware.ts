import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const pathname = request.nextUrl.pathname
  const isAdminPage = pathname.startsWith('/admin')
  const isLoginPage = pathname === '/admin/login'
  const isAdminApi = pathname.startsWith('/api/admin')
  const isLoginApi = pathname === '/api/admin/auth/login'
  const isMfaApi = pathname === '/api/admin/auth/mfa'

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Fail CLOSED if auth backend env vars are missing
  if (!supabaseUrl || !supabaseKey) {
    if (isAdminApi) {
      return NextResponse.json(
        { error: 'Service unavailable: Authentication provider is not configured.' },
        { status: 503 }
      )
    }
    if (isAdminPage && !isLoginPage) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
    return supabaseResponse
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const role = user?.app_metadata?.role
  const isAdminUser = Boolean(user && role === 'admin')

  // Check whether this admin has an enrolled MFA factor that still requires AAL2 verification
  let mfaPending = false
  if (isAdminUser && !isLoginApi) {
    const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
    if (aalData?.nextLevel === 'aal2' && aalData?.currentLevel !== 'aal2') {
      mfaPending = true
    }
  }

  // Protect Admin API Routes
  if (isAdminApi && !isLoginApi) {
    if (!isAdminUser) {
      return NextResponse.json(
        { error: 'Unauthorized: Administrator access required.' },
        { status: 401 }
      )
    }
    if (mfaPending && !isMfaApi) {
      return NextResponse.json(
        { error: 'Two-factor authentication verification required.' },
        { status: 403 }
      )
    }
    return supabaseResponse
  }

  // Protect Admin UI Pages
  if (isAdminPage) {
    if (isLoginPage) {
      if (isAdminUser && !mfaPending) {
        const rawNext = request.nextUrl.searchParams.get('next') || '/admin'
        // Prevent open redirects to external domains
        const safeNext =
          rawNext.startsWith('/') && !rawNext.startsWith('//') && !rawNext.includes('\\')
            ? rawNext
            : '/admin'
        return NextResponse.redirect(new URL(safeNext, request.url))
      }
      return supabaseResponse
    }

    if (!isAdminUser || mfaPending) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('next', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
  ],
}
