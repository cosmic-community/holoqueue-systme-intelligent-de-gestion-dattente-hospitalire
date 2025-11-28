export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-medical-lightblue to-medical-lightgreen">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-medical-blue mb-4"></div>
        <p className="text-gray-700 font-semibold">Chargement de HoloQueue...</p>
      </div>
    </div>
  )
}