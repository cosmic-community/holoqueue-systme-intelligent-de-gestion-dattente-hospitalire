import { QueueTicket, ServiceType, PriorityLevel } from '@/types'

// Calculate estimated wait time based on queue position and service type
export function calculateWaitTime(
  position: number,
  serviceType: ServiceType,
  priority: PriorityLevel = 'normal'
): number {
  // Base wait time per person (in minutes)
  const baseWaitTimes: Record<ServiceType, number> = {
    consultation: 15,
    emergency: 5,
    radiology: 20,
    lab: 10,
    pharmacy: 5,
  }

  // Priority multipliers
  const priorityMultipliers: Record<PriorityLevel, number> = {
    urgent: 0.2,
    high: 0.5,
    normal: 1.0,
    low: 1.5,
  }

  const baseTime = baseWaitTimes[serviceType] || 15
  const multiplier = priorityMultipliers[priority] || 1.0

  return Math.round(position * baseTime * multiplier)
}

// Generate unique ticket number
export function generateTicketNumber(serviceType: ServiceType): string {
  const prefix: Record<ServiceType, string> = {
    consultation: 'C',
    emergency: 'E',
    radiology: 'R',
    lab: 'L',
    pharmacy: 'P',
  }

  const letter = prefix[serviceType] || 'A'
  const number = Math.floor(Math.random() * 999) + 1
  return `${letter}${number.toString().padStart(3, '0')}`
}

// Sort tickets by priority and check-in time
export function sortTicketsByPriority(tickets: QueueTicket[]): QueueTicket[] {
  const priorityOrder: Record<PriorityLevel, number> = {
    urgent: 0,
    high: 1,
    normal: 2,
    low: 3,
  }

  return [...tickets].sort((a, b) => {
    // First sort by priority
    const priorityA = priorityOrder[a.metadata.priority?.key || 'normal']
    const priorityB = priorityOrder[b.metadata.priority?.key || 'normal']
    
    if (priorityA !== priorityB) {
      return priorityA - priorityB
    }

    // Then sort by check-in time
    return new Date(a.metadata.checkin_time).getTime() - new Date(b.metadata.checkin_time).getTime()
  })
}

// Update queue positions for all waiting tickets
export function updateQueuePositions(tickets: QueueTicket[]): QueueTicket[] {
  const waitingTickets = tickets.filter(t => t.metadata.status.key === 'waiting')
  const sortedTickets = sortTicketsByPriority(waitingTickets)

  return sortedTickets.map((ticket, index) => ({
    ...ticket,
    metadata: {
      ...ticket.metadata,
      queue_position: index + 1,
      estimated_wait: calculateWaitTime(
        index + 1,
        ticket.metadata.service_type.key,
        ticket.metadata.priority?.key
      ),
    },
  }))
}

// Get next ticket to call
export function getNextTicket(tickets: QueueTicket[]): QueueTicket | null {
  const waitingTickets = tickets.filter(t => t.metadata.status.key === 'waiting')
  const sortedTickets = sortTicketsByPriority(waitingTickets)
  return sortedTickets[0] || null
}

// Format wait time for display
export function formatWaitTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`
}

// Get status color for UI
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    waiting: 'bg-blue-100 text-blue-800',
    called: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-green-100 text-green-800',
    completed: 'bg-gray-100 text-gray-800',
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

// Get priority color for UI
export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    urgent: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    normal: 'bg-blue-100 text-blue-800',
    low: 'bg-gray-100 text-gray-800',
  }
  return colors[priority] || 'bg-gray-100 text-gray-800'
}