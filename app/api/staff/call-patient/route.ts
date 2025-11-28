import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function POST(request: Request) {
  try {
    const { ticketId, roomId } = await request.json()

    if (!ticketId || !roomId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Update ticket status to "called" and assign room
    await cosmic.objects.updateOne(ticketId, {
      metadata: {
        status: 'called',
        assigned_room: roomId
      }
    })

    // Update room availability
    await cosmic.objects.updateOne(roomId, {
      metadata: {
        available: false
      }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error calling patient:', error)
    return NextResponse.json(
      { error: 'Failed to call patient' },
      { status: 500 }
    )
  }
}