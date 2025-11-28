import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import { QueueTicket } from '@/types'

export async function GET() {
  try {
    const response = await cosmic.objects
      .find({ type: 'queue-tickets' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)

    // Sort tickets manually since .sort() is not available in SDK v1.5+
    const tickets = (response.objects as QueueTicket[]).sort((a, b) => {
      const dateA = new Date(a.metadata.checkin_time).getTime()
      const dateB = new Date(b.metadata.checkin_time).getTime()
      return dateA - dateB
    })

    return NextResponse.json({ tickets })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ tickets: [] })
    }
    console.error('Error fetching queue:', error)
    return NextResponse.json(
      { error: 'Failed to fetch queue' },
      { status: 500 }
    )
  }
}