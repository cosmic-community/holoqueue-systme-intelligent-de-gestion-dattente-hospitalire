import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function POST(request: Request) {
  try {
    const { ticketId } = await request.json()

    if (!ticketId) {
      return NextResponse.json(
        { error: 'Missing ticket ID' },
        { status: 400 }
      )
    }

    // Get ticket to find assigned room
    const ticketResponse = await cosmic.objects.findOne({
      id: ticketId
    }).props(['id', 'metadata']).depth(1)

    const ticket = ticketResponse.object as any

    // Update ticket status to completed
    await cosmic.objects.updateOne(ticketId, {
      metadata: {
        status: 'completed'
      }
    })

    // Mark room as available again
    if (ticket.metadata.assigned_room?.id) {
      await cosmic.objects.updateOne(ticket.metadata.assigned_room.id, {
        metadata: {
          available: true
        }
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error completing consultation:', error)
    return NextResponse.json(
      { error: 'Failed to complete consultation' },
      { status: 500 }
    )
  }
}