import Link from 'next/link'
import { cosmic } from '@/lib/cosmic'
import { QueueTicket, HospitalRoom } from '@/types'

export default async function HomePage() {
  // Fetch queue statistics
  let totalWaiting = 0
  let totalRooms = 0

  try {
    const ticketsResponse = await cosmic.objects
      .find({ 
        type: 'queue-tickets',
        'metadata.status': 'waiting'
      })
      .props(['id'])
      .depth(0)
    
    totalWaiting = ticketsResponse.objects.length
  } catch (error) {
    console.error('Error fetching tickets:', error)
  }

  try {
    const roomsResponse = await cosmic.objects
      .find({ type: 'hospital-rooms' })
      .props(['id'])
      .depth(0)
    
    totalRooms = roomsResponse.objects.length
  } catch (error) {
    console.error('Error fetching rooms:', error)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-lightblue to-medical-lightgreen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-medical-blue rounded-xl flex items-center justify-center text-2xl">
                🏥
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">HoloQueue</h1>
                <p className="text-sm text-gray-600">Système Intelligent de Gestion d'Attente</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Bienvenue à l'Hôpital 🏥
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Découvrez notre système innovant de gestion d'attente avec affichage holographique 3D, 
              application patient intelligente et tableau de bord pour le personnel médical.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">👥</div>
              <div className="text-3xl font-bold text-medical-blue mb-1">{totalWaiting}</div>
              <div className="text-gray-600">Patients en Attente</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">🏥</div>
              <div className="text-3xl font-bold text-medical-green mb-1">{totalRooms}</div>
              <div className="text-gray-600">Salles Disponibles</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">⏱️</div>
              <div className="text-3xl font-bold text-warning mb-1">~15 min</div>
              <div className="text-gray-600">Temps d'Attente Moyen</div>
            </div>
          </div>

          {/* Main Actions */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Holographic Display */}
            <Link href="/hologram" className="group">
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  🔮
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Affichage Holographique 3D
                </h3>
                <p className="text-gray-600 mb-4">
                  Visualisation immersive de la file d'attente en temps réel avec Three.js
                </p>
                <div className="inline-flex items-center gap-2 text-medical-blue font-semibold">
                  Voir l'hologramme
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Patient App */}
            <Link href="/patient" className="group">
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  📱
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Application Patient
                </h3>
                <p className="text-gray-600 mb-4">
                  Accédez à votre espace personnalisé avec suivi en temps réel et assistant virtuel
                </p>
                <div className="inline-flex items-center gap-2 text-medical-blue font-semibold">
                  Scanner le QR code
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Staff Dashboard */}
            <Link href="/staff" className="group">
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  👨‍⚕️
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Tableau de Bord Personnel
                </h3>
                <p className="text-gray-600 mb-4">
                  Gérez les appels de patients et mettez à jour la file d'attente en temps réel
                </p>
                <div className="inline-flex items-center gap-2 text-medical-blue font-semibold">
                  Accéder au tableau de bord
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>

          {/* Features Section */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Fonctionnalités Principales
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-medical-lightblue rounded-xl flex items-center justify-center text-2xl">
                  ⏱️
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Prédiction Intelligente</h4>
                  <p className="text-gray-600">Algorithme estimant le temps d'attente avec précision</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-medical-lightblue rounded-xl flex items-center justify-center text-2xl">
                  🔔
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Notifications Intelligentes</h4>
                  <p className="text-gray-600">Alertes push sans installation d'application</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-medical-lightgreen rounded-xl flex items-center justify-center text-2xl">
                  🗺️
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Carte Interactive</h4>
                  <p className="text-gray-600">Navigation en temps réel vers les salles</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-medical-lightgreen rounded-xl flex items-center justify-center text-2xl">
                  🧘
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Espace Attente Confort</h4>
                  <p className="text-gray-600">Mini-jeux, méditation et musique relaxante</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-medical-lightblue rounded-xl flex items-center justify-center text-2xl">
                  🤖
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Assistant Virtuel</h4>
                  <p className="text-gray-600">Avatar intelligent guidant et rassurant les patients</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-medical-lightgreen rounded-xl flex items-center justify-center text-2xl">
                  📊
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Analytics en Temps Réel</h4>
                  <p className="text-gray-600">Statistiques sur les flux et temps d'attente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2025 HoloQueue - Système Intelligent de Gestion d'Attente Hospitalière</p>
          <p className="mt-2 text-sm">Propulsé par Cosmic CMS</p>
        </div>
      </footer>
    </div>
  )
}