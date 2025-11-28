import { User, Session } from '@/types'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET as string

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required')
}

// Create JWT token
export function createToken(user: User, ticketId?: string): string {
  const payload = {
    userId: user.id,
    name: user.name,
    role: user.role,
    ticketId,
  }

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '24h',
  })
}

// Verify JWT token
export function verifyToken(token: string): Session | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any
    
    return {
      user: {
        id: decoded.userId,
        name: decoded.name,
        role: decoded.role,
      },
      ticketId: decoded.ticketId,
      expiresAt: new Date(decoded.exp * 1000).toISOString(),
    }
  } catch (error) {
    return null
  }
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

// Verify password
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// Create patient session
export function createPatientSession(ticketId: string, patientName: string): string {
  const user: User = {
    id: ticketId,
    name: patientName,
    role: 'patient',
  }

  return createToken(user, ticketId)
}

// Create staff session
export function createStaffSession(staffId: string, staffName: string): string {
  const user: User = {
    id: staffId,
    name: staffName,
    role: 'staff',
  }

  return createToken(user)
}

// Extract token from Authorization header
export function extractToken(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  return authHeader.substring(7)
}

// Get session from request
export function getSessionFromRequest(authHeader: string | null): Session | null {
  const token = extractToken(authHeader)
  if (!token) return null
  return verifyToken(token)
}