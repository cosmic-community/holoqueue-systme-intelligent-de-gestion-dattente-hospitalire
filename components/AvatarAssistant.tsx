'use client'

import { useState } from 'react'
import { AssistantMessage } from '@/types'
import { marked } from 'marked'

interface AvatarAssistantProps {
  message: AssistantMessage;
}

export default function AvatarAssistant({ message }: AvatarAssistantProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const contentHtml = marked(message.metadata.message_content)

  const getAvatarEmoji = () => {
    const emotion = message.metadata.avatar_emotion?.key || 'helpful'
    const emojis = {
      happy: '😊',
      calm: '😌',
      helpful: '🤗',
      reassuring: '💙'
    }
    return emojis[emotion] || '🤖'
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 border-2 border-purple-200">
      {/* Avatar Header */}
      <div className="text-center mb-4">
        <div className="w-24 h-24 mx-auto bg-white rounded-full shadow-lg flex items-center justify-center text-5xl mb-3 animate-bounce-slow">
          {getAvatarEmoji()}
        </div>
        <h3 className="text-xl font-bold text-gray-900">
          {message.metadata.icon} {message.metadata.title}
        </h3>
      </div>

      {/* Message Content */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div 
          className={`prose prose-sm max-w-none text-gray-700 ${!isExpanded && 'line-clamp-6'}`}
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
        
        {!isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="mt-3 text-medical-blue hover:text-blue-700 font-semibold text-sm"
          >
            Lire la suite →
          </button>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-4 space-y-2">
        <button className="w-full bg-medical-blue text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors text-sm font-semibold">
          💬 Poser une question
        </button>
        <button className="w-full bg-white text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm font-semibold border border-gray-200">
          📚 Voir les FAQ
        </button>
      </div>
    </div>
  )
}