import { NextRequest, NextResponse } from 'next/server'
import {
  MAX_RESUME_BYTES,
  pickResumeData,
  resumeStoreOperations,
  validateResumeData,
  ResumeData,
} from '../../../../lib/resumeStore'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const resumeId = searchParams.get('id')

    // No id: nothing to return. This used to list every saved resume's id, name and email to
    // anyone who asked (closed 25 Dec 2026). A resume is reachable only by its own id.
    if (!resumeId) {
      return NextResponse.json(
        { success: false, message: 'Resume id is required' },
        { status: 400 }
      )
    }

    // Get specific resume by ID
    const resume = resumeStoreOperations.get(resumeId)

    if (!resume) {
      return NextResponse.json(
        {
          success: false,
          message: 'Resume not found',
        },
        { status: 404 }
      )
    }

    // Return the complete resume data
    return NextResponse.json({
      success: true,
      data: resume,
    })
  } catch (error) {
    console.error('Error retrieving resume:', error instanceof Error ? error.name : 'unknown')
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

// PUT endpoint to update an existing resume. The whole resume is sent, checked like a new one.
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const resumeId = searchParams.get('id')

    if (!resumeId) {
      return NextResponse.json(
        {
          success: false,
          message: 'Resume ID is required',
        },
        { status: 400 }
      )
    }

    const raw = await request.text()
    if (Buffer.byteLength(raw, 'utf8') > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Resume is too large to save' },
        { status: 413 }
      )
    }
    let body: unknown
    try {
      body = JSON.parse(raw)
    } catch {
      return NextResponse.json({ success: false, message: 'Invalid resume data' }, { status: 400 })
    }
    const validation = validateResumeData(body)
    if (!validation.isValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid resume data', errors: validation.errors },
        { status: 400 }
      )
    }

    // Update the resume data
    const success = resumeStoreOperations.update(resumeId, pickResumeData(body as ResumeData))

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Resume not found',
        },
        { status: 404 }
      )
    }

    // Get the updated resume to return the updatedAt timestamp
    const updatedResume = resumeStoreOperations.get(resumeId)

    return NextResponse.json({
      success: true,
      message: 'Resume updated successfully',
      data: {
        id: resumeId,
        updatedAt: updatedResume?.updatedAt || new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error('Error updating resume:', error instanceof Error ? error.name : 'unknown')
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

// There is no DELETE: nothing on the site used it, and it let anyone holding an id remove a resume
// (removed 25 Dec 2026).
