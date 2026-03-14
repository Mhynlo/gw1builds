import { NextResponse } from 'next/server'

export function demoModeNotImplementedResponse() {
  return NextResponse.json(
    {
      error: 'Demo mode is read-only. This action is not available.',
      code: 'DEMO_MODE_READ_ONLY',
    },
    { status: 501 }
  )
}
