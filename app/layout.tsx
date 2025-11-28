import type { Metadata } from 'next'
import './globals.css'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'HoloQueue - Système Intelligent de Gestion d\'Attente Hospitalière',
  description: 'Plateforme web intelligente pour la gestion de files d\'attente avec affichage holographique 3D, application patient et tableau de bord médical',
  keywords: 'hôpital, file d\'attente, hologramme, 3D, gestion patients, système intelligent',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="fr">
      <head>
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className="antialiased">
        {children}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}