import { NextRequest, NextResponse } from 'next/server'
import { resumeStoreOperations, validateResumeData, ResumeData } from '../../../../lib/resumeStore'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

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
    const result = resumeStoreOperations.save(body as ResumeData)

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
    console.error('Error saving resume:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

// There is no GET here. A debugging endpoint used to list every saved resume's id, name and email
// to anyone (closed 25 Dec 2026).
export async function GET() {
  return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 })
}
