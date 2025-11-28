'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { QueueTicket, AssistantMessage } from '@/types'
import { formatWaitTime, getStatusColor } from '@/lib/queue-utils'
import AvatarAssistant from './AvatarAssistant'
import HospitalMap from './HospitalMap'
import ComfortSpace from './ComfortSpace'

export default function PatientDashboard() {
  const router = useRouter()
  const [ticket, setTicket] = useState<QueueTicket | null>(null)
  const [messages, setMessages] = useState<AssistantMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'queue' | 'map' | 'comfort'>('queue')

  useEffect(() => {
    const token = localStorage.getItem('patient_token')
    if (!token) {
      router.push('/patient')
      return
    }

    // Fetch ticket data
    fetchTicketData(token)

    // Fetch assistant messages
    fetchMessages()

    // Set up real-time updates
    const eventSource = new EventSource('/api/queue/stream')
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.ticketId === ticket?.id) {
        setTicket(data.ticket)
      }
    }

    return () => {
      eventSource.close()
    }
  }, [router, ticket?.id])

  const fetchTicketData = async (token: string) => {
    try {
      const response = await fetch('/api/patient/ticket', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to fetch ticket')
      }

      const data = await response.json()
      setTicket(data.ticket)
    } catch (error) {
      console.error('Error fetching ticket:', error)
      router.push('/patient')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages')
      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages)
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-medical-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!ticket) {
    return null
  }

  const welcomeMessage = messages.find(m => m.metadata.message_type.key === 'welcome')

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Bonjour, {ticket.metadata.patient_name} 👋
            </h1>
            <p className="text-gray-600">Votre numéro de ticket</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-medical-blue">
              {ticket.metadata.ticket_number}
            </div>
            <div className={`mt-2 inline-block px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(ticket.metadata.status.key)}`}>
              {ticket.metadata.status.value}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Queue Info & Avatar */}
        <div className="lg:col-span-2 space-y-6">
          {/* Queue Status Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">⏱️</span>
              Votre Position
            </h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-medical-lightblue rounded-xl">
                <div className="text-4xl font-bold text-medical-blue mb-2">
                  {ticket.metadata.queue_position || 0}
                </div>
                <div className="text-gray-700 font-medium">Personnes avant vous</div>
              </div>
              <div className="text-center p-4 bg-medical-lightgreen rounded-xl">
                <div className="text-4xl font-bold text-medical-green mb-2">
                  {formatWaitTime(ticket.metadata.estimated_wait || 0)}
                </div>
                <div className="text-gray-700 font-medium">Temps d'attente estimé</div>
              </div>
            </div>

            {ticket.metadata.assigned_room && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🚪</span>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Salle assignée: {ticket.metadata.assigned_room.metadata.room_name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {ticket.metadata.assigned_room.metadata.floor.value} - 
                      Salle {ticket.metadata.assigned_room.metadata.room_number}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('queue')}
                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                  activeTab === 'queue'
                    ? 'bg-medical-blue text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                📊 File d'Attente
              </button>
              <button
                onClick={() => setActiveTab('map')}
                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                  activeTab === 'map'
                    ? 'bg-medical-blue text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                🗺️ Carte
              </button>
              <button
                onClick={() => setActiveTab('comfort')}
                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                  activeTab === 'comfort'
                    ? 'bg-medical-blue text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                🧘 Attente Confort
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'queue' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Informations de la file</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Service</span>
                      <span className="font-semibold">{ticket.metadata.service_type.value}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Heure d'arrivée</span>
                      <span className="font-semibold">
                        {new Date(ticket.metadata.checkin_time).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    {ticket.metadata.priority && (
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-700">Priorité</span>
                        <span className="font-semibold">{ticket.metadata.priority.value}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'map' && <HospitalMap assignedRoom={ticket.metadata.assigned_room} />}
              
              {activeTab === 'comfort' && <ComfortSpace messages={messages} />}
            </div>
          </div>
        </div>

        {/* Right Column: Avatar Assistant */}
        <div className="lg:col-span-1">
          {welcomeMessage && (
            <AvatarAssistant message={welcomeMessage} />
          )}
        </div>
      </div>
    </div>
  )
}