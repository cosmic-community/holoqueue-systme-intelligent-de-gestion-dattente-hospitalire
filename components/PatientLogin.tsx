'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function PatientLogin() {
  const router = useRouter()
  const [patientName, setPatientName] = useState('')
  const [serviceType, setServiceType] = useState<string>('consultation')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/patient/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient_name: patientName,
          service_type: serviceType
        })
      })

      if (!response.ok) {
        throw new Error('Échec de l\'enregistrement')
      }

      const data = await response.json()
      
      // Store token in localStorage
      localStorage.setItem('patient_token', data.token)
      
      // Redirect to dashboard
      router.push('/patient/dashboard')
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4">
            <span className="text-4xl">🏥</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenue à HoloQueue
          </h1>
          <p className="text-gray-600">
            Enregistrez-vous pour rejoindre la file d'attente
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Patient Name */}
            <div>
              <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-2">
                Votre nom
              </label>
              <input
                type="text"
                id="patientName"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                placeholder="Entrez votre nom"
              />
            </div>

            {/* Service Type */}
            <div>
              <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-2">
                Type de service
              </label>
              <select
                id="serviceType"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent"
              >
                <option value="consultation">Consultation générale</option>
                <option value="emergency">Urgences</option>
                <option value="radiology">Radiologie</option>
                <option value="lab">Laboratoire</option>
                <option value="pharmacy">Pharmacie</option>
              </select>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-medical-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Enregistrement...' : 'Obtenir mon numéro'}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-start gap-3 text-sm text-gray-600">
              <span className="text-xl">ℹ️</span>
              <p>
                Après l'enregistrement, vous recevrez un numéro de ticket et pourrez suivre 
                votre position en temps réel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}