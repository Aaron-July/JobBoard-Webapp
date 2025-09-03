import { Request, Response, NextFunction } from 'express';
import { randomBytes } from 'crypto';
import { db } from './db';
import { devSessions } from '@shared/schema';
import { eq, and, gt } from 'drizzle-orm';

// Developer access password (you can change this)
const DEV_PASSWORD = process.env.DEV_PASSWORD || 'dev123';

// Session duration (24 hours)
const SESSION_DURATION = 24 * 60 * 60 * 1000;

export interface DevRequest extends Request {
  devSessionId?: string;
}

// Generate a new session token
function generateSessionToken(): string {
  return randomBytes(32).toString('hex');
}

// Create a new developer session
export async function createDevSession(): Promise<string> {
  const sessionToken = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_DURATION);

  await db.insert(devSessions).values({
    sessionToken,
    expiresAt,
  });

  return sessionToken;
}

// Validate developer session
export async function validateDevSession(sessionToken: string): Promise<boolean> {
  if (!sessionToken) return false;

  const sessions = await db
    .select()
    .from(devSessions)
    .where(
      and(
        eq(devSessions.sessionToken, sessionToken),
        gt(devSessions.expiresAt, new Date())
      )
    );

  return sessions.length > 0;
}

// Clean up expired sessions
export async function cleanupExpiredSessions(): Promise<void> {
  await db
    .delete(devSessions)
    .where(eq(devSessions.expiresAt, new Date()));
}

// Middleware to protect developer routes
export async function requireDevAuth(req: DevRequest, res: Response, next: NextFunction) {
  const sessionToken = req.cookies?.dev_session || req.headers.authorization?.replace('Bearer ', '');

  if (!sessionToken) {
    return res.status(401).json({ error: 'Developer authentication required' });
  }

  const isValid = await validateDevSession(sessionToken);
  if (!isValid) {
    // Clear invalid session cookie
    res.clearCookie('dev_session');
    return res.status(401).json({ error: 'Invalid or expired developer session' });
  }

  req.devSessionId = sessionToken;
  next();
}

// Developer login function
export async function devLogin(password: string): Promise<string | null> {
  if (password !== DEV_PASSWORD) {
    return null;
  }

  const sessionToken = await createDevSession();
  return sessionToken;
}

// Developer logout function
export async function devLogout(sessionToken: string): Promise<void> {
  await db
    .delete(devSessions)
    .where(eq(devSessions.sessionToken, sessionToken));
}

// Optional: Clean up expired sessions periodically
setInterval(cleanupExpiredSessions, 60 * 60 * 1000); // Every hour