'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { QueueTicket, HospitalRoom } from '@/types'
import { formatWaitTime, getStatusColor, getPriorityColor } from '@/lib/queue-utils'

export default function StaffDashboard() {
  const router = useRouter()
  const [tickets, setTickets] = useState<QueueTicket[]>([])
  const [rooms, setRooms] = useState<HospitalRoom[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedService, setSelectedService] = useState<string>('all')

  useEffect(() => {
    const staffName = localStorage.getItem('staff_name')
    if (!staffName) {
      router.push('/staff')
      return
    }

    fetchData()

    // Set up real-time updates
    const eventSource = new EventSource('/api/queue/stream')
    eventSource.onmessage = () => {
      fetchData()
    }

    return () => {
      eventSource.close()
    }
  }, [router])

  const fetchData = async () => {
    try {
      const [ticketsRes, roomsRes] = await Promise.all([
        fetch('/api/queue'),
        fetch('/api/rooms')
      ])

      if (ticketsRes.ok) {
        const ticketsData = await ticketsRes.json()
        setTickets(ticketsData.tickets)
      }

      if (roomsRes.ok) {
        const roomsData = await roomsRes.json()
        setRooms(roomsData.rooms)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCallPatient = async (ticketId: string, roomId: string) => {
    try {
      const response = await fetch('/api/staff/call-patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticketId, roomId })
      })

      if (response.ok) {
        fetchData()
      }
    } catch (error) {
      console.error('Error calling patient:', error)
    }
  }

  const handleCompleteConsultation = async (ticketId: string) => {
    try {
      const response = await fetch('/api/staff/complete-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticketId })
      })

      if (response.ok) {
        fetchData()
      }
    } catch (error) {
      console.error('Error completing consultation:', error)
    }
  }

  const filteredTickets = selectedService === 'all'
    ? tickets
    : tickets.filter(t => t.metadata.service_type.key === selectedService)

  const waitingTickets = filteredTickets.filter(t => t.metadata.status.key === 'waiting')
  const calledTickets = filteredTickets.filter(t => t.metadata.status.key === 'called')
  const inProgressTickets = filteredTickets.filter(t => t.metadata.status.key === 'in_progress')

  const availableRooms = rooms.filter(r => r.metadata.available)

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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Tableau de Bord Personnel 👨‍⚕️
            </h1>
            <p className="text-gray-600">
              Bienvenue, {localStorage.getItem('staff_name')}
            </p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('staff_name')
              localStorage.removeItem('staff_role')
              router.push('/staff')
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-semibold"
          >
            Déconnexion
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="text-4xl mb-2">⏱️</div>
          <div className="text-3xl font-bold text-blue-600">{waitingTickets.length}</div>
          <div className="text-gray-600 text-sm">En Attente</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <div className="text-4xl mb-2">📢</div>
          <div className="text-3xl font-bold text-yellow-600">{calledTickets.length}</div>
          <div className="text-gray-600 text-sm">Appelés</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <div className="text-4xl mb-2">🏥</div>
          <div className="text-3xl font-bold text-green-600">{inProgressTickets.length}</div>
          <div className="text-gray-600 text-sm">En Consultation</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <div className="text-4xl mb-2">🚪</div>
          <div className="text-3xl font-bold text-purple-600">{availableRooms.length}</div>
          <div className="text-gray-600 text-sm">Salles Disponibles</div>
        </div>
      </div>

      {/* Service Filter */}
      <div className="bg-white rounded-xl shadow p-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedService('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedService === 'all'
                ? 'bg-medical-blue text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Tous les services
          </button>
          <button
            onClick={() => setSelectedService('consultation')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedService === 'consultation'
                ? 'bg-medical-blue text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Consultation
          </button>
          <button
            onClick={() => setSelectedService('emergency')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedService === 'emergency'
                ? 'bg-medical-blue text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Urgences
          </button>
          <button
            onClick={() => setSelectedService('lab')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedService === 'lab'
                ? 'bg-medical-blue text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Laboratoire
          </button>
        </div>
      </div>

      {/* Queue Management */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Waiting Queue */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">⏱️</span>
            File d'Attente ({waitingTickets.length})
          </h2>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {waitingTickets.map(ticket => (
              <div key={ticket.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-bold text-2xl text-medical-blue">
                    {ticket.metadata.ticket_number}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(ticket.metadata.priority?.key || 'normal')}`}>
                    {ticket.metadata.priority?.value || 'Normale'}
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Patient:</span>
                    <span className="font-semibold">{ticket.metadata.patient_name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service:</span>
                    <span className="font-semibold">{ticket.metadata.service_type.value}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Attente:</span>
                    <span className="font-semibold">{formatWaitTime(ticket.metadata.estimated_wait || 0)}</span>
                  </div>
                </div>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleCallPatient(ticket.id, e.target.value)
                    }
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                  defaultValue=""
                >
                  <option value="" disabled>Appeler vers une salle...</option>
                  {availableRooms.map(room => (
                    <option key={room.id} value={room.id}>
                      {room.metadata.room_number} - {room.metadata.room_name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            {waitingTickets.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p className="text-lg">Aucun patient en attente</p>
              </div>
            )}
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">🏥</span>
            En Consultation ({inProgressTickets.length})
          </h2>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {inProgressTickets.map(ticket => (
              <div key={ticket.id} className="border border-green-200 bg-green-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-bold text-2xl text-green-600">
                    {ticket.metadata.ticket_number}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(ticket.metadata.status.key)}`}>
                    {ticket.metadata.status.value}
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Patient:</span>
                    <span className="font-semibold">{ticket.metadata.patient_name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Salle:</span>
                    <span className="font-semibold">
                      {ticket.metadata.assigned_room?.metadata?.room_number || '—'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleCompleteConsultation(ticket.id)}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Marquer comme terminé
                </button>
              </div>
            ))}
            {inProgressTickets.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p className="text-lg">Aucune consultation en cours</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}