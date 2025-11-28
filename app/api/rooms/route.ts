import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import { HospitalRoom } from '@/types'

export async function GET() {
  try {
    const response = await cosmic.objects
      .find({ type: 'hospital-rooms' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(0)

    return NextResponse.json({ 
      rooms: response.objects as HospitalRoom[] 
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ rooms: [] })
    }
    console.error('Error fetching rooms:', error)
    return NextResponse.json(
      { error: 'Failed to fetch rooms' },
      { status: 500 }
    )
  }
}