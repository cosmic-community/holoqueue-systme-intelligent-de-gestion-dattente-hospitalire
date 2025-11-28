'use client'

import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { QueueTicket } from '@/types'

interface HologramDisplayProps {
  queueData: {
    waiting: QueueTicket[];
    called: QueueTicket[];
    inProgress: QueueTicket[];
    total: number;
  };
}

export default function HologramDisplay({ queueData }: HologramDisplayProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [currentTime, setCurrentTime] = useState(new Date())
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Generate QR code for patient app
  useEffect(() => {
    const appUrl = `${window.location.origin}/patient`
    QRCode.toDataURL(appUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#0070f3',
        light: '#ffffff'
      }
    }).then(setQrCodeUrl)
  }, [])

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simple particle animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }> = []

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1
      })
    }

    function animate() {
      if (!ctx || !canvas) return
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(0, 112, 243, 0.5)'

      particles.forEach(particle => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()

        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {/* Background canvas animation */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
      />

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-8 py-12 h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-white mb-4 animate-pulse-slow">
            🏥 HoloQueue
          </h1>
          <div className="text-2xl text-blue-300">
            {currentTime.toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit'
            })}
          </div>
        </div>

        {/* Main grid layout */}
        <div className="flex-1 grid grid-cols-3 gap-8">
          {/* Left: Currently Called */}
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-3xl p-8 backdrop-blur-sm border border-yellow-500/30">
            <h2 className="text-3xl font-bold text-yellow-300 mb-6 flex items-center gap-3">
              <span className="text-4xl">📢</span>
              Numéros Appelés
            </h2>
            <div className="space-y-4">
              {queueData.called.length === 0 ? (
                <p className="text-white/70 text-xl">Aucun appel en cours</p>
              ) : (
                queueData.called.map(ticket => (
                  <div 
                    key={ticket.id}
                    className="bg-white/10 rounded-2xl p-6 backdrop-blur border border-yellow-400/50 animate-bounce-slow"
                  >
                    <div className="text-5xl font-bold text-yellow-300 mb-2">
                      {ticket.metadata.ticket_number}
                    </div>
                    <div className="text-xl text-white">
                      {ticket.metadata.assigned_room?.metadata?.room_name || 'Salle à confirmer'}
                    </div>
                    <div className="text-lg text-yellow-200 mt-2">
                      {ticket.metadata.assigned_room?.metadata?.room_number || '—'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Center: Queue & QR Code */}
          <div className="flex flex-col gap-6">
            {/* Queue Status */}
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl p-8 backdrop-blur-sm border border-blue-500/30">
              <h2 className="text-3xl font-bold text-blue-300 mb-6 flex items-center gap-3">
                <span className="text-4xl">👥</span>
                File d'Attente
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-300 mb-2">
                    {queueData.waiting.length}
                  </div>
                  <div className="text-white/80 text-lg">En attente</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-green-300 mb-2">
                    {queueData.inProgress.length}
                  </div>
                  <div className="text-white/80 text-lg">En consultation</div>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl p-8 backdrop-blur-sm border border-purple-500/30 flex-1 flex flex-col items-center justify-center">
              <h2 className="text-3xl font-bold text-purple-300 mb-6 text-center">
                📱 Scannez pour Accéder à l'App
              </h2>
              {qrCodeUrl && (
                <div className="bg-white p-4 rounded-2xl">
                  <img 
                    src={qrCodeUrl} 
                    alt="QR Code pour l'application patient"
                    className="w-48 h-48"
                  />
                </div>
              )}
              <p className="text-white/80 text-lg mt-4 text-center">
                Suivez votre position en temps réel
              </p>
            </div>
          </div>

          {/* Right: Next in Queue */}
          <div className="bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-3xl p-8 backdrop-blur-sm border border-green-500/30">
            <h2 className="text-3xl font-bold text-green-300 mb-6 flex items-center gap-3">
              <span className="text-4xl">⏱️</span>
              Prochains Patients
            </h2>
            <div className="space-y-4">
              {queueData.waiting.slice(0, 5).map((ticket, index) => (
                <div 
                  key={ticket.id}
                  className="bg-white/10 rounded-2xl p-4 backdrop-blur border border-green-400/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-green-300 w-12">
                      #{index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-2xl font-bold text-white">
                        {ticket.metadata.ticket_number}
                      </div>
                      <div className="text-sm text-white/70">
                        {ticket.metadata.service_type.value}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg text-green-300">
                        ~{ticket.metadata.estimated_wait || 15} min
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-white/60 text-xl">
          <p>Pour les personnes sans téléphone, veuillez vous présenter à l'accueil</p>
        </div>
      </div>
    </div>
  )
}