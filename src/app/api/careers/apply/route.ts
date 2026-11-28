import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'

const ALLOWED_EXTENSIONS = new Set(['pdf', 'doc', 'docx'])
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '',
])

function normalizeSafeUrl(value: string | null): string | null {
  if (!value) return null
  const trimmed = value.trim().slice(0, 300)
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
    return parsed.toString()
  } catch {
    return null
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    const resumeFile = formData.get('resume') as File | null
    const name = ((formData.get('name') || formData.get('candidate_name')) as string | null)?.trim()
    const email = ((formData.get('email') || formData.get('candidate_email')) as string | null)?.trim()
    const phone = ((formData.get('phone') || formData.get('candidate_phone')) as string | null)?.trim().slice(0, 30) || null
    const linkedin_url = normalizeSafeUrl(formData.get('linkedin_url') as string | null)
    const portfolio_url = normalizeSafeUrl(formData.get('portfolio_url') as string | null)
    const job_title = ((formData.get('job_title') || formData.get('role_title')) as string | null)?.trim().slice(0, 150) || 'General Application'
    const job_id = ((formData.get('job_id') || formData.get('role_id')) as string | null)?.trim() || null
    const cover_letter = (formData.get('cover_letter') as string | null)?.trim().slice(0, 5000) || null

    if (!name || name.length < 2 || name.length > 100 || !email || !resumeFile) {
      return NextResponse.json(
        { error: 'Valid name, email, and resume file are required.' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email) || email.length > 150) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    // Validate file size (10 MB max) and extension/MIME allowlist
    const MAX_SIZE = 10 * 1024 * 1024
    if (resumeFile.size <= 0 || resumeFile.size > MAX_SIZE) {
      return NextResponse.json(
        { error: 'Resume file must be non-empty and cannot exceed 10 MB.' },
        { status: 400 }
      )
    }

    const fileExt = resumeFile.name.split('.').pop()?.toLowerCase() || ''
    if (!ALLOWED_EXTENSIONS.has(fileExt) || !ALLOWED_MIME_TYPES.has(resumeFile.type || '')) {
      return NextResponse.json(
        { error: 'Only PDF, DOC, and DOCX resume files are accepted.' },
        { status: 400 }
      )
    }

    const supabase = createAdminClient()

    // 1. Upload resume to Supabase Storage bucket: pulse41-resumes
    const safeContentType =
      fileExt === 'pdf'
        ? 'application/pdf'
        : fileExt === 'doc'
        ? 'application/msword'
        : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    const sanitizedBase = resumeFile.name
      .replace(/\.[^/.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 60)
    const fileName = `${Date.now()}-${sanitizedBase || 'resume'}.${fileExt}`
    const filePath = `resumes/${fileName}`

    const arrayBuffer = await resumeFile.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const { error: uploadError } = await supabase.storage
      .from('pulse41-resumes')
      .upload(filePath, buffer, {
        contentType: safeContentType,
        upsert: false,
      })

    if (uploadError) {
      console.error('Resume storage upload failed:', uploadError)
      return NextResponse.json(
        { error: 'Failed to store resume file. Please try again.' },
        { status: 500 }
      )
    }

    const { data: urlData } = supabase.storage
      .from('pulse41-resumes')
      .getPublicUrl(filePath)

    const resume_url = urlData.publicUrl

    // 2. Insert application into public.job_applications table
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    const validJobId = job_id && uuidRegex.test(job_id) ? job_id : null

    const { data: appData, error: dbError } = await supabase
      .from('job_applications')
      .insert({
        job_id: validJobId,
        job_title,
        name,
        email,
        phone,
        linkedin_url,
        portfolio_url,
        resume_url,
        cover_letter,
        status: 'new',
      })
      .select()
      .single()

    if (dbError) {
      console.error('Job application DB insert failed:', dbError)
      return NextResponse.json(
        { error: 'Failed to record job application.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Application received and logged.',
      application_id: appData.id,
      applicationId: appData.id,
      resume_url,
      resumeUrl: resume_url,
    })
  } catch (err) {
    console.error('Apply API error:', err)
    return NextResponse.json(
      { error: 'Unable to process application. Please try again later.' },
      { status: 500 }
    )
  }
}
