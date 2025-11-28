# HoloQueue - Système Intelligent de Gestion d'Attente Hospitalière

![HoloQueue Banner](https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&h=300&fit=crop&auto=format)

Une plateforme web intelligente qui transforme l'expérience d'attente hospitalière en combinant affichage holographique 3D, application patient accessible par QR code, et tableau de bord pour le personnel médical.

## ✨ Features

- 🎫 **Gestion de File d'Attente en Temps Réel** - Suivi instantané des positions et appels
- 🏥 **Affichage Holographique 3D** - Visualisation immersive avec Three.js
- 📱 **Application Web Progressive** - Accessible par QR code sans téléchargement
- 🤖 **Assistant Virtuel Intelligent** - Avatar guidant et rassurant les patients
- 🗺️ **Carte Interactive de l'Hôpital** - Navigation en temps réel
- 🧘 **Espace Attente Confort** - Mini-jeux, méditation, musique relaxante
- ⏱️ **Prédiction Intelligente** - Estimation précise du temps d'attente
- 🔔 **Notifications Intelligentes** - Alertes push sans installation
- 👨‍⚕️ **Tableau de Bord Personnel** - Interface simple pour le staff médical
- 📊 **Analytics en Temps Réel** - Statistiques sur les flux patients

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6929ce25c5646c2bd110c9c6&clone_repository=6929d399c5646c2bd110ca2f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "fait moi 1. L'Hologramme (HoloQueue) 3D avec js 3d qui a ca
C'est un écran holographique placé à l'entrée de l'hôpital.
Il montre la file d'attente en temps réel
Il montre les numéros appelés
Il montre un QR code pour accéder à l'app
Il aide les gens qui n'ont PAS de téléphone
 plus ajouter a ce scanne une autre application web qui a application web intelligente, accessible simplement en scannant un QR code à l'entrée de l'hôpital, sans téléchargement. Dès son arrivée, le patient ouvre l'application et accède à un espace personnalisé qui affiche son numéro, le nombre de personnes avant lui et le temps d'attente estimé, mis à jour automatiquement en temps réel grâce à un algorithme de prédiction. L'application offre également des notifications intelligentes, même sans installation, pour prévenir le patient lorsque son tour approche ou lorsqu'il doit se diriger vers une salle particulière. Pour rendre l'expérience plus humaine, un avatar assistant apparaît dans l'interface pour expliquer les étapes, rassurer l'utilisateur et répondre à ses questions courantes. L'application inclut aussi une carte simple et interactive de l'hôpital permettant au patient de se repérer facilement, ainsi qu'un espace "Attente Confort" proposant des conseils de relaxation, mini-jeux ou musiques apaisantes pour réduire le stress de l'attente. En parallèle, le personnel médical dispose d'un tableau de bord très simple pour appeler les patients et mettre à jour la file, ce qui synchronise instantanément l'application de tous les usagers. Ainsi, l'application web transforme la file d'attente en une expérience fluide, rassurante, moderne et entièrement centrée sur le patient."

### Code Generation Prompt

> "Based on the content model I created for [content model prompt above], now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **3D Graphics:** Three.js & React Three Fiber
- **CMS:** Cosmic
- **Real-time:** Server-Sent Events (SSE)
- **Runtime:** Bun
- **Authentication:** JWT-based sessions
- **Deployment:** Vercel-ready

## 📋 Prerequisites

- Bun 1.0.0 or higher
- Node.js 18+ (for compatibility)
- A Cosmic account with bucket access
- Modern browser with WebGL support (for 3D hologram)

## 🚀 Getting Started

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd holoqueue
```

2. **Install dependencies**
```bash
bun install
```

3. **Configure environment variables**

Create a `.env.local` file in the root directory:

```env
# Cosmic CMS Configuration (automatically provided)
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=your-secure-jwt-secret-minimum-32-characters

# Optional: Analytics & Monitoring
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

4. **Run the development server**
```bash
bun run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
bun run build
bun run start
```

## 📚 Cosmic SDK Examples

### Fetching Queue Tickets

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all waiting tickets
const { objects: tickets } = await cosmic.objects
  .find({ 
    type: 'queue-tickets',
    'metadata.status': 'waiting'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Creating a New Ticket

```typescript
await cosmic.objects.insertOne({
  title: `Patient - ${patientName}`,
  type: 'queue-tickets',
  metadata: {
    ticket_number: 'A042',
    patient_name: patientName,
    status: 'waiting',
    priority: 'normal',
    service_type: 'consultation',
    checkin_time: new Date().toISOString(),
    estimated_wait: 15,
    queue_position: 3
  }
})
```

### Updating Ticket Status

```typescript
await cosmic.objects.updateOne(ticketId, {
  metadata: {
    status: 'called',
    assigned_room: roomId
  }
})
```

### Fetching Hospital Rooms

```typescript
const { objects: rooms } = await cosmic.objects
  .find({ 
    type: 'hospital-rooms',
    'metadata.available': true
  })
  .props(['id', 'title', 'metadata'])
  .depth(0)
```

### Getting Assistant Messages

```typescript
const { objects: messages } = await cosmic.objects
  .find({ 
    type: 'assistant-messages',
    'metadata.message_type': 'welcome'
  })
  .props(['id', 'title', 'metadata'])
  .depth(0)
```

## 🏥 Cosmic CMS Integration

### Content Types

The application uses three main content types:

#### 1. Queue Tickets (`queue-tickets`)
- Ticket Number, Patient Name, Status
- Priority Level, Service Type
- Assigned Room (object relationship)
- Check-in Time, Estimated Wait Time
- Queue Position

#### 2. Hospital Rooms (`hospital-rooms`)
- Room Number, Room Name, Room Type
- Floor, Description
- Map Coordinates (JSON)
- Availability Status
- Photo & Icon

#### 3. Assistant Messages (`assistant-messages`)
- Message Type, Title, Content (Markdown)
- Avatar Emotion
- Display Priority
- Relaxation Content (JSON)

### Real-time Updates

The application uses Server-Sent Events (SSE) to provide real-time updates:

```typescript
// Client-side subscription
const eventSource = new EventSource('/api/queue/stream')
eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data)
  // Update UI with new queue data
}
```

## 🚀 Deployment Options

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the "Deploy" button above
2. Connect your GitHub repository
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on every push to main branch

### Environment Variables for Production

Set these in your Vercel project settings:

- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key
- `COSMIC_WRITE_KEY` - Your Cosmic write key
- `JWT_SECRET` - Secure random string (32+ characters)
- `NEXT_PUBLIC_APP_URL` - Your production URL

### Manual Deployment

```bash
# Build for production
bun run build

# Start production server
bun run start
```

## 📱 Application Roles & Features

### 👤 Patient Interface
- Scan QR code at hospital entrance
- View personal ticket number and position
- Real-time wait time estimates
- Interactive hospital map
- Comfort activities (games, meditation, music)
- Push notifications for turn approaching

### 👨‍⚕️ Medical Staff Dashboard
- Call next patient in queue
- Assign patients to specific rooms
- View real-time queue statistics
- Manage room availability
- Emergency priority handling

### 🖥️ Holographic Display (Entrance)
- 3D visualization of queue using Three.js
- Display called ticket numbers
- Show QR code for app access
- Real-time updates synchronized with system

## 🔒 Security Features

- JWT-based authentication
- Role-based access control (Patient, Staff, Admin)
- Secure environment variable management
- Input validation and sanitization
- Rate limiting on API endpoints

## 📊 Analytics & Monitoring

- Real-time queue length tracking
- Average wait time calculations
- Patient flow analytics
- Room utilization statistics
- Service type distribution

## 🌐 Browser Support

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile browsers (iOS Safari, Chrome Mobile) ✅

## 📄 License

MIT License - feel free to use this project for your hospital or healthcare facility.

## 🤝 Support

For questions or support, please contact your Cosmic CMS administrator or refer to the [Cosmic Documentation](https://www.cosmicjs.com/docs).

---

Built with ❤️ using [Cosmic](https://www.cosmicjs.com) - The Headless CMS for modern applications.

<!-- README_END -->