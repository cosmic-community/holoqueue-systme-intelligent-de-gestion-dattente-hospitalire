'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function StaffLogin() {
  const router = useRouter()
  const [staffName, setStaffName] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Simple authentication (in production, use proper authentication)
    if (password === 'staff2024') {
      // Create a simple staff session
      localStorage.setItem('staff_name', staffName)
      localStorage.setItem('staff_role', 'staff')
      router.push('/staff/dashboard')
    } else {
      setError('Mot de passe incorrect')
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4">
            <span className="text-4xl">👨‍⚕️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Connexion Personnel Médical
          </h1>
          <p className="text-gray-600">
            Accédez au tableau de bord de gestion
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="staffName" className="block text-sm font-medium text-gray-700 mb-2">
                Nom du personnel
              </label>
              <input
                type="text"
                id="staffName"
                required
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                placeholder="Entrez votre nom"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                placeholder="Entrez votre mot de passe"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-medical-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center">
              Mot de passe de démo: <code className="bg-gray-100 px-2 py-1 rounded">staff2024</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}