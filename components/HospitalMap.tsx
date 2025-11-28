'use client'

import { useEffect, useState } from 'react'
import { HospitalRoom } from '@/types'

interface HospitalMapProps {
  assignedRoom?: HospitalRoom;
}

export default function HospitalMap({ assignedRoom }: HospitalMapProps) {
  const [rooms, setRooms] = useState<HospitalRoom[]>([])
  const [selectedFloor, setSelectedFloor] = useState<string>('ground')

  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      const response = await fetch('/api/rooms')
      if (response.ok) {
        const data = await response.json()
        setRooms(data.rooms)
      }
    } catch (error) {
      console.error('Error fetching rooms:', error)
    }
  }

  const floorRooms = rooms.filter(room => room.metadata.floor.key === selectedFloor)

  const floors = [
    { key: 'ground', label: 'Rez-de-chaussée' },
    { key: 'first', label: '1er étage' },
    { key: 'second', label: '2ème étage' },
    { key: 'third', label: '3ème étage' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Carte Interactive de l'Hôpital</h3>
        <p className="text-gray-600 text-sm mb-4">
          Sélectionnez un étage pour voir les salles disponibles
        </p>

        {/* Floor Selector */}
        <div className="flex gap-2 mb-6">
          {floors.map(floor => (
            <button
              key={floor.key}
              onClick={() => setSelectedFloor(floor.key)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                selectedFloor === floor.key
                  ? 'bg-medical-blue text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {floor.label}
            </button>
          ))}
        </div>

        {/* Map Display */}
        <div className="bg-gray-50 rounded-xl p-6 min-h-[400px] relative">
          {/* Simple grid layout for rooms */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {floorRooms.map(room => {
              const isAssigned = assignedRoom?.id === room.id
              
              return (
                <div
                  key={room.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isAssigned
                      ? 'bg-yellow-50 border-yellow-400 shadow-lg'
                      : room.metadata.available
                      ? 'bg-green-50 border-green-300'
                      : 'bg-red-50 border-red-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{room.metadata.icon || '🏥'}</div>
                  <div className="font-bold text-gray-900 mb-1">
                    {room.metadata.room_number}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    {room.metadata.room_name}
                  </div>
                  {isAssigned && (
                    <div className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded font-semibold">
                      Votre salle
                    </div>
                  )}
                  {!isAssigned && (
                    <div className={`text-xs px-2 py-1 rounded font-semibold ${
                      room.metadata.available
                        ? 'bg-green-200 text-green-800'
                        : 'bg-red-200 text-red-800'
                    }`}>
                      {room.metadata.available ? 'Disponible' : 'Occupée'}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {floorRooms.length === 0 && (
            <div className="text-center text-gray-500 py-12">
              <p className="text-lg">Aucune salle à cet étage</p>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-4 flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 border-2 border-green-300 rounded"></div>
            <span className="text-gray-600">Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-200 border-2 border-red-300 rounded"></div>
            <span className="text-gray-600">Occupée</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-200 border-2 border-yellow-400 rounded"></div>
            <span className="text-gray-600">Votre salle assignée</span>
          </div>
        </div>
      </div>
    </div>
  )
}