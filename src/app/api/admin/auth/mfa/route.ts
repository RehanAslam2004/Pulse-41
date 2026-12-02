import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

interface MfaRateLimitRecord {
  attempts: number
  firstAttempt: number
  lockedUntil: number
}

const mfaRateLimitMap = new Map<string, MfaRateLimitRecord>()
const MAX_MFA_ATTEMPTS = 5
const ATTEMPT_WINDOW_MS = 10 * 60 * 1000
const LOCKOUT_DURATION_MS = 15 * 60 * 1000

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || request.headers.get('cf-connecting-ip') || 'unknown-ip'
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    const body = await request.json()
    const { factorId, code } = body

    if (typeof factorId !== 'string' || !factorId.trim() || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'Verification factor and 6-digit code are required.' },
        { status: 400 }
      )
    }

    const normalizedCode = code.replace(/\s+/g, '')
    if (!/^\d{6}$/.test(normalizedCode)) {
      return NextResponse.json(
        { error: 'Please enter a valid 6-digit authenticator code.' },
        { status: 400 }
      )
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: 'Authentication provider is not configured.' },
        { status: 503 }
      )
    }

    const cookieStore = await cookies()
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        },
      },
    })

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || user.app_metadata?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in with an administrator account first.' },
        { status: 401 }
      )
    }

    const rateLimitKey = `${ip}:${user.id}`
    const now = Date.now()
    const record = mfaRateLimitMap.get(rateLimitKey)
    if (record) {
      if (now < record.lockedUntil) {
        const remainingMin = Math.ceil((record.lockedUntil - now) / 60000)
        return NextResponse.json(
          { error: `Too many invalid verification codes. Please wait ${remainingMin} minute(s).` },
          {
            status: 429,
            headers: { 'Retry-After': String(Math.ceil((record.lockedUntil - now) / 1000)) },
          }
        )
      }
      if (now - record.firstAttempt > ATTEMPT_WINDOW_MS) {
        record.attempts = 0
        record.firstAttempt = now
        record.lockedUntil = 0
      }
    }

    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId: factorId.trim(),
      code: normalizedCode,
    })

    if (error) {
      const current = mfaRateLimitMap.get(rateLimitKey) || {
        attempts: 0,
        firstAttempt: now,
        lockedUntil: 0,
      }
      current.attempts += 1
      if (current.attempts >= MAX_MFA_ATTEMPTS) {
        current.lockedUntil = now + LOCKOUT_DURATION_MS
      }
      mfaRateLimitMap.set(rateLimitKey, current)

      return NextResponse.json(
        { error: 'Invalid or expired authenticator code. Please try again.' },
        { status: 401 }
      )
    }

    mfaRateLimitMap.delete(rateLimitKey)
    console.log(`[SECURITY AUDIT] Admin TOTP MFA verified: ${user.email} from ${ip}`)

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: 'admin',
        name: user.user_metadata?.name || 'Administrator',
      },
    })
  } catch (err) {
    console.error('Admin MFA verification error:', err)
    return NextResponse.json(
      { error: 'Internal security error during two-factor verification.' },
      { status: 500 }
    )
  }
}
