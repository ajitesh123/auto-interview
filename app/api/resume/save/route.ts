import { NextRequest, NextResponse } from 'next/server'
import {
  MAX_RESUME_BYTES,
  pickResumeData,
  resumeStoreOperations,
  validateResumeData,
  ResumeData,
} from '../../../../lib/resumeStore'

export async function POST(request: NextRequest) {
  try {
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

    // Validate the incoming data
    const validation = validateResumeData(body)
    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid resume data',
          errors: validation.errors,
        },
        { status: 400 }
      )
    }

    // Save the resume data
    const result = resumeStoreOperations.save(pickResumeData(body as ResumeData))

    // Return success response with the resume ID
    return NextResponse.json({
      success: true,
      message: 'Resume saved successfully',
      data: {
        id: result.id,
        createdAt: result.createdAt,
      },
    })
  } catch (error) {
    // The reason stays in the server log; it is not sent to the browser.
    console.error('Error saving resume:', error instanceof Error ? error.name : 'unknown')
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

// There is no GET here. A debugging endpoint used to list every saved resume's id, name and email
// to anyone (closed 25 Dec 2026).
export async function GET() {
  return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 })
}
