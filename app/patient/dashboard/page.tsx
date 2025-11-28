import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import PatientDashboard from '@/components/PatientDashboard'

export default async function PatientDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-lightblue to-medical-lightgreen">
      <PatientDashboard />
    </div>
  )
}