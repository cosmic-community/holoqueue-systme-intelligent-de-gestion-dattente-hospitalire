import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'
import { generateTicketNumber, calculateWaitTime } from '@/lib/queue-utils'
import { createPatientSession } from '@/lib/auth'
import { CreateTicketData } from '@/types'

export async function POST(request: Request) {
  try {
    const body: CreateTicketData = await request.json()
    
    const { patient_name, service_type, priority = 'normal' } = body

    if (!patient_name || !service_type) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate ticket number
    const ticketNumber = generateTicketNumber(service_type)

    // Get current queue position
    const existingTickets = await cosmic.objects
      .find({ 
        type: 'queue-tickets',
        'metadata.status': 'waiting',
        'metadata.service_type': service_type
      })
      .props(['id'])
      .depth(0)

    const queuePosition = existingTickets.objects.length + 1
    const estimatedWait = calculateWaitTime(queuePosition, service_type, priority)

    // Create ticket
    const response = await cosmic.objects.insertOne({
      title: `Patient - ${patient_name}`,
      type: 'queue-tickets',
      metadata: {
        ticket_number: ticketNumber,
        patient_name,
        status: 'waiting',
        priority,
        service_type,
        checkin_time: new Date().toISOString(),
        estimated_wait: estimatedWait,
        queue_position: queuePosition
      }
    })

    // Create session token
    const token = createPatientSession(response.object.id, patient_name)

    return NextResponse.json({
      success: true,
      ticket: response.object,
      token
    })
  } catch (error) {
    console.error('Error registering patient:', error)
    return NextResponse.json(
      { error: 'Failed to register patient' },
      { status: 500 }
    )
  }
}