// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Queue Ticket Types
export type QueueStatus = 'waiting' | 'called' | 'in_progress' | 'completed';
export type PriorityLevel = 'low' | 'normal' | 'high' | 'urgent';
export type ServiceType = 'consultation' | 'emergency' | 'radiology' | 'lab' | 'pharmacy';

export interface QueueTicket extends CosmicObject {
  type: 'queue-tickets';
  metadata: {
    ticket_number: string;
    patient_name: string;
    status: {
      key: QueueStatus;
      value: string;
    };
    priority?: {
      key: PriorityLevel;
      value: string;
    };
    assigned_room?: HospitalRoom;
    checkin_time: string;
    estimated_wait?: number;
    service_type: {
      key: ServiceType;
      value: string;
    };
    queue_position?: number;
  };
}

// Hospital Room Types
export type RoomType = 'consultation' | 'emergency' | 'radiology' | 'laboratory' | 'pharmacy' | 'waiting';
export type FloorLevel = 'ground' | 'first' | 'second' | 'third';

export interface MapCoordinates {
  x: number;
  y: number;
}

export interface HospitalRoom extends CosmicObject {
  type: 'hospital-rooms';
  metadata: {
    room_number: string;
    room_name: string;
    room_type: {
      key: RoomType;
      value: string;
    };
    floor: {
      key: FloorLevel;
      value: string;
    };
    description?: string;
    map_coordinates?: MapCoordinates;
    available?: boolean;
    icon?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Assistant Message Types
export type MessageType = 'welcome' | 'wait_update' | 'comfort_tip' | 'navigation' | 'faq';
export type AvatarEmotion = 'happy' | 'calm' | 'helpful' | 'reassuring';

export interface RelaxationContent {
  type?: string;
  games?: Array<{
    name: string;
    icon: string;
    duration: string;
    difficulty: string;
  }>;
  [key: string]: any;
}

export interface AssistantMessage extends CosmicObject {
  type: 'assistant-messages';
  metadata: {
    message_type: {
      key: MessageType;
      value: string;
    };
    title: string;
    message_content: string;
    avatar_emotion?: {
      key: AvatarEmotion;
      value: string;
    };
    icon?: string;
    display_priority?: number;
    relaxation_content?: RelaxationContent;
  };
}

// API Response Types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Queue Statistics
export interface QueueStats {
  totalWaiting: number;
  averageWaitTime: number;
  currentlyCalled: number;
  totalCompleted: number;
  byService: Record<ServiceType, number>;
  byPriority: Record<PriorityLevel, number>;
}

// User Types for Authentication
export interface User {
  id: string;
  name: string;
  role: 'patient' | 'staff' | 'admin';
  email?: string;
}

export interface Session {
  user: User;
  ticketId?: string;
  expiresAt: string;
}

// Real-time Event Types
export interface QueueUpdateEvent {
  type: 'ticket_called' | 'ticket_updated' | 'ticket_completed' | 'queue_changed';
  ticketId?: string;
  ticketNumber?: string;
  data: any;
  timestamp: string;
}

// Form Data Types
export interface CreateTicketData {
  patient_name: string;
  service_type: ServiceType;
  priority?: PriorityLevel;
}

export interface UpdateTicketData {
  status?: QueueStatus;
  assigned_room?: string;
  estimated_wait?: number;
  queue_position?: number;
}

// Utility Types
export type OptionalMetadata<T extends CosmicObject> = Partial<T['metadata']>;
export type CreateTicketMetadata = Omit<QueueTicket['metadata'], 'ticket_number' | 'checkin_time' | 'queue_position'>;