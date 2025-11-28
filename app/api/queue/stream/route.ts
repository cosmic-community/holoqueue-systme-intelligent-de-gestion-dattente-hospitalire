import { NextResponse } from 'next/server'

// Server-Sent Events endpoint for real-time updates
export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      // Send initial connection message
      const initialMessage = `data: ${JSON.stringify({ 
        type: 'connected', 
        timestamp: new Date().toISOString() 
      })}\n\n`
      controller.enqueue(encoder.encode(initialMessage))

      // Send heartbeat every 30 seconds
      const heartbeatInterval = setInterval(() => {
        const heartbeat = `data: ${JSON.stringify({ 
          type: 'heartbeat', 
          timestamp: new Date().toISOString() 
        })}\n\n`
        controller.enqueue(encoder.encode(heartbeat))
      }, 30000)

      // Clean up on close
      return () => {
        clearInterval(heartbeatInterval)
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}