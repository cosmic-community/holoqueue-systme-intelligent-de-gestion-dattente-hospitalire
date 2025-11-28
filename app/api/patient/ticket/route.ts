import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import { getSessionFromRequest } from '@/lib/auth'
import { QueueTicket } from '@/types'

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('Authorization')
    const session = getSessionFromRequest(authHeader)

    if (!session || session.user.role !== 'patient' || !session.ticketId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const response = await cosmic.objects
      .findOne({
        id: session.ticketId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)

    return NextResponse.json({
      ticket: response.object as QueueTicket
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json(
        { error: 'Ticket not found' },
        { status: 404 }
      )
    }
    console.error('Error fetching ticket:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ticket' },
      { status: 500 }
    )
  }
}