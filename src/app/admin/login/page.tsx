'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PulseLogo } from '@/components/brand/PulseLogo'
import { SignInPage } from '@/components/ui/sign-in'

function sanitizeNextUrl(rawNext: string | null): string {
  if (!rawNext) return '/admin'
  if (rawNext.startsWith('/') && !rawNext.startsWith('//') && !rawNext.includes('\\')) {
    return rawNext
  }
  return '/admin'
}

export default function AdminLoginPage() {
  const router = useRouter()
  const [nextUrl, setNextUrl] = useState('/admin')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null)
  const [mfaCode, setMfaCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      setNextUrl(sanitizeNextUrl(params.get('next')))
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (mfaFactorId) {
        const res = await fetch('/api/admin/auth/mfa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ factorId: mfaFactorId, code: mfaCode }),
        })
        const data = await res.json()
        if (!res.ok) {
          throw new Error(data.error || 'Two-factor verification failed.')
        }
        router.push(nextUrl)
        router.refresh()
        return
      }

      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed. Please check credentials.')
      }

      if (data.requiresMfa && data.factorId) {
        setMfaFactorId(data.factorId)
        setMfaCode('')
        return
      }

      router.push(nextUrl)
      router.refresh()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred during sign in.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelMfa = () => {
    setMfaFactorId(null)
    setMfaCode('')
    setError(null)
  }

  const handleResetPassword = () => {
    setError(
      'Password resets for administrative accounts require verification by Pulse41 system administration. Please contact info@pulse41.com.'
    )
  }

  return (
    <SignInPage
      logo={
        <Link href="/" className="inline-block transition-opacity hover:opacity-85">
          <PulseLogo height={22} />
        </Link>
      }
      title={
        <span className="font-extrabold text-slate-900 tracking-tight">
          {mfaFactorId ? 'Two-Factor Verification' : 'Admin Console'}
        </span>
      }
      description={
        mfaFactorId
          ? 'Enter the 6-digit verification code from your authenticator app to complete sign-in.'
          : 'Authorized administrative access for Pulse41 systems and content management.'
      }
      error={error}
      loading={loading}
      emailValue={email}
      passwordValue={password}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      mfaRequired={Boolean(mfaFactorId)}
      mfaCode={mfaCode}
      onMfaCodeChange={setMfaCode}
      onCancelMfa={handleCancelMfa}
      onSignIn={handleSubmit}
      onResetPassword={handleResetPassword}
      heroImageSrc="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=85"
      testimonials={[]}
      backLink={
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl transition-all shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Pulse41</span>
        </Link>
      }
    />
  )
}
