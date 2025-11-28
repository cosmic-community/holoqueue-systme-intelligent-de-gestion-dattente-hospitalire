'use client'

import { useState } from 'react'
import { AssistantMessage } from '@/types'
import { marked } from 'marked'

interface ComfortSpaceProps {
  messages: AssistantMessage[];
}

export default function ComfortSpace({ messages }: ComfortSpaceProps) {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)

  const comfortMessages = messages.filter(m => m.metadata.message_type.key === 'comfort_tip')

  const activities = [
    { id: 'meditation', icon: '🧘', title: 'Méditation Guidée', duration: '5 min', color: 'from-purple-100 to-pink-100' },
    { id: 'breathing', icon: '🌬️', title: 'Exercice de Respiration', duration: '3 min', color: 'from-blue-100 to-cyan-100' },
    { id: 'puzzle', icon: '🧩', title: 'Puzzle Zen', duration: '10 min', color: 'from-green-100 to-teal-100' },
    { id: 'coloring', icon: '🎨', title: 'Coloriage Numérique', duration: 'Libre', color: 'from-yellow-100 to-orange-100' },
    { id: 'music', icon: '🎵', title: 'Musique Relaxante', duration: 'Libre', color: 'from-indigo-100 to-purple-100' },
    { id: 'reading', icon: '📚', title: 'Lecture Apaisante', duration: 'Libre', color: 'from-rose-100 to-red-100' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Espace Attente Confort</h3>
        <p className="text-gray-600 text-sm mb-6">
          Détendez-vous avec nos activités relaxantes pendant votre attente
        </p>

        {/* Activities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {activities.map(activity => (
            <button
              key={activity.id}
              onClick={() => setSelectedActivity(activity.id)}
              className={`p-4 rounded-xl bg-gradient-to-br ${activity.color} hover:shadow-lg transition-all transform hover:-translate-y-1 text-left`}
            >
              <div className="text-3xl mb-2">{activity.icon}</div>
              <div className="font-semibold text-gray-900 text-sm mb-1">
                {activity.title}
              </div>
              <div className="text-xs text-gray-600">
                {activity.duration}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Activity Display */}
        {selectedActivity && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-bold text-gray-900">
                {activities.find(a => a.id === selectedActivity)?.title}
              </h4>
              <button
                onClick={() => setSelectedActivity(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="text-6xl mb-4">
                {activities.find(a => a.id === selectedActivity)?.icon}
              </div>
              <p className="text-gray-600 mb-4">
                Activité relaxante pour rendre votre attente plus agréable
              </p>
              <button className="bg-medical-blue text-white py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
                Commencer
              </button>
            </div>
          </div>
        )}

        {/* Comfort Tips */}
        {comfortMessages.length > 0 && !selectedActivity && (
          <div className="space-y-4">
            <h4 className="font-bold text-gray-900">Conseils de Bien-être</h4>
            {comfortMessages.map(message => (
              <div key={message.id} className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{message.metadata.icon}</span>
                  <div className="flex-1">
                    <h5 className="font-semibold text-gray-900 mb-2">
                      {message.metadata.title}
                    </h5>
                    <div 
                      className="prose prose-sm text-gray-600 line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: marked(message.metadata.message_content) }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}