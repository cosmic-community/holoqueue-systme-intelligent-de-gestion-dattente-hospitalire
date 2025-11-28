import HologramDisplay from '@/components/HologramDisplay'
import { cosmic, hasStatus } from '@/lib/cosmic'
import { QueueTicket } from '@/types'

async function getQueueData() {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'queue-tickets'
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    const tickets = response.objects as QueueTicket[]
    
    // Sort by status and priority
    const waitingTickets = tickets.filter(t => t.metadata.status.key === 'waiting')
    const calledTickets = tickets.filter(t => t.metadata.status.key === 'called')
    const inProgressTickets = tickets.filter(t => t.metadata.status.key === 'in_progress')
    
    return {
      waiting: waitingTickets,
      called: calledTickets,
      inProgress: inProgressTickets,
      total: tickets.length
    }
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return { waiting: [], called: [], inProgress: [], total: 0 }
    }
    throw error
  }
}

export default async function HologramPage() {
  const queueData = await getQueueData()

  return (
    <div className="min-h-screen bg-black">
      <HologramDisplay queueData={queueData} />
    </div>
  )
}