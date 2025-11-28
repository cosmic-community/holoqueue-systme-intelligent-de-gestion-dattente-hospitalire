import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import { AssistantMessage } from '@/types'

export async function GET() {
  try {
    const response = await cosmic.objects
      .find({ type: 'assistant-messages' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(0)

    // Sort by display priority manually
    const messages = (response.objects as AssistantMessage[]).sort((a, b) => {
      const priorityA = a.metadata.display_priority || 999
      const priorityB = b.metadata.display_priority || 999
      return priorityA - priorityB
    })

    return NextResponse.json({ messages })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ messages: [] })
    }
    console.error('Error fetching messages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    )
  }
}