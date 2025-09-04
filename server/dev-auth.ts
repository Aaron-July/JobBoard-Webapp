import { Request, Response, NextFunction } from 'express';
import { randomBytes, createHash } from 'crypto';
import bcrypt from 'bcryptjs';
import { db } from './db';
import { devSessions, devUsers, auditLogs } from '@shared/schema';
import { eq, and, gt } from 'drizzle-orm';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';

// Legacy developer password for backward compatibility
const DEV_PASSWORD = process.env.DEV_PASSWORD || 'dev123';

// Session duration (24 hours)
const SESSION_DURATION = 24 * 60 * 60 * 1000;

export interface DevRequest extends Request {
  devSessionId?: string;
  devUser?: {
    id: string;
    username: string;
    email: string;
    role: 'admin' | 'author';
  };
}

export interface DevLoginResult {
  success: boolean;
  sessionToken?: string;
  user?: {
    id: string;
    username: string;
    email: string;
    role: 'admin' | 'author';
  };
  requiresTwoFactor?: boolean;
  error?: string;
}

// Generate a new session token
function generateSessionToken(): string {
  return randomBytes(32).toString('hex');
}

// Create a new developer session
export async function createDevSession(userId?: string, ipAddress?: string, userAgent?: string): Promise<string> {
  const sessionToken = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_DURATION);

  await db.insert(devSessions).values({
    sessionToken,
    userId,
    ipAddress,
    userAgent,
    expiresAt,
  });

  return sessionToken;
}

// Validate developer session and return user info
export async function validateDevSession(sessionToken: string): Promise<{
  valid: boolean;
  user?: {
    id: string;
    username: string;
    email: string;
    role: 'admin' | 'author';
  };
}> {
  if (!sessionToken) return { valid: false };

  const sessions = await db
    .select({
      session: devSessions,
      user: devUsers,
    })
    .from(devSessions)
    .leftJoin(devUsers, eq(devSessions.userId, devUsers.id))
    .where(
      and(
        eq(devSessions.sessionToken, sessionToken),
        gt(devSessions.expiresAt, new Date())
      )
    );

  if (sessions.length === 0) return { valid: false };

  const session = sessions[0];
  
  // Handle legacy sessions (no userId) - these are valid for backward compatibility
  if (!session.session.userId) {
    return {
      valid: true,
      user: {
        id: 'legacy',
        username: 'Developer',
        email: 'developer@local',
        role: 'admin' as 'admin' | 'author',
      },
    };
  }
  
  // Handle user-based sessions - require active user
  if (!session.user || !session.user.isActive) {
    return { valid: false };
  }

  return {
    valid: true,
    user: {
      id: session.user.id,
      username: session.user.username,
      email: session.user.email,
      role: session.user.role as 'admin' | 'author',
    },
  };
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

  const validation = await validateDevSession(sessionToken);
  if (!validation.valid) {
    // Clear invalid session cookie
    res.clearCookie('dev_session');
    return res.status(401).json({ error: 'Invalid or expired developer session' });
  }

  req.devSessionId = sessionToken;
  req.devUser = validation.user;
  next();
}

// Middleware to require admin role
export async function requireAdminRole(req: DevRequest, res: Response, next: NextFunction) {
  if (!req.devUser) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  if (req.devUser.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  next();
}

// Enhanced developer login with user management
export async function devLogin(
  usernameOrPassword: string,
  password?: string,
  twoFactorCode?: string,
  ipAddress?: string,
  userAgent?: string
): Promise<DevLoginResult> {
  // Backward compatibility - if only one parameter, treat as legacy password
  if (!password) {
    if (usernameOrPassword !== DEV_PASSWORD) {
      return { success: false, error: 'Invalid password' };
    }

    const sessionToken = await createDevSession(undefined, ipAddress, userAgent);
    return {
      success: true,
      sessionToken,
      user: {
        id: 'legacy',
        username: 'Developer',
        email: 'developer@local',
        role: 'admin',
      },
    };
  }

  // New user-based authentication
  const users = await db
    .select()
    .from(devUsers)
    .where(
      and(
        eq(devUsers.username, usernameOrPassword),
        eq(devUsers.isActive, true)
      )
    );

  if (users.length === 0) {
    return { success: false, error: 'Invalid username or password' };
  }

  const user = users[0];
  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    return { success: false, error: 'Invalid username or password' };
  }

  // Check 2FA if enabled
  if (user.twoFactorEnabled && user.twoFactorSecret) {
    if (!twoFactorCode) {
      return { success: false, requiresTwoFactor: true };
    }

    const isValid2FA = authenticator.verify({
      token: twoFactorCode,
      secret: user.twoFactorSecret,
    });

    if (!isValid2FA) {
      return { success: false, error: 'Invalid 2FA code' };
    }
  }

  // Update last login
  await db
    .update(devUsers)
    .set({ lastLoginAt: new Date() })
    .where(eq(devUsers.id, user.id));

  // Log the login
  await logAuditEvent(user.id, 'login', 'auth', null, null, { username: user.username }, ipAddress, userAgent);

  const sessionToken = await createDevSession(user.id, ipAddress, userAgent);

  return {
    success: true,
    sessionToken,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role as 'admin' | 'author',
    },
  };
}

// Developer logout function
export async function devLogout(sessionToken: string, ipAddress?: string, userAgent?: string): Promise<void> {
  // Get session info before deletion for audit log
  const sessions = await db
    .select({ userId: devSessions.userId })
    .from(devSessions)
    .where(eq(devSessions.sessionToken, sessionToken));

  if (sessions.length > 0 && sessions[0].userId) {
    await logAuditEvent(sessions[0].userId, 'logout', 'auth', null, null, null, ipAddress, userAgent);
  }

  await db
    .delete(devSessions)
    .where(eq(devSessions.sessionToken, sessionToken));
}

// User Management Functions
export async function createDevUser(userData: {
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'author';
}): Promise<{ success: boolean; user?: any; error?: string }> {
  try {
    const hashedPassword = await bcrypt.hash(userData.password, 12);

    const [user] = await db
      .insert(devUsers)
      .values({
        ...userData,
        password: hashedPassword,
      })
      .returning();

    return {
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error: any) {
    if (error.code === '23505') { // Unique constraint violation
      return { success: false, error: 'Username or email already exists' };
    }
    return { success: false, error: 'Failed to create user' };
  }
}

// 2FA Setup Functions
export async function setup2FA(userId: string): Promise<{ secret: string; qrCodeUrl: string }> {
  const user = await db.select().from(devUsers).where(eq(devUsers.id, userId)).limit(1);
  if (!user.length) throw new Error('User not found');

  const secret = authenticator.generateSecret();
  const serviceName = 'JobConnect CMS';
  const accountName = user[0].email;
  
  const otpauth = authenticator.keyuri(accountName, serviceName, secret);
  const qrCodeUrl = await QRCode.toDataURL(otpauth);

  // Store the secret (not enabled yet)
  await db
    .update(devUsers)
    .set({ twoFactorSecret: secret })
    .where(eq(devUsers.id, userId));

  return { secret, qrCodeUrl };
}

export async function verify2FA(userId: string, token: string): Promise<boolean> {
  const user = await db.select().from(devUsers).where(eq(devUsers.id, userId)).limit(1);
  if (!user.length || !user[0].twoFactorSecret) return false;

  const isValid = authenticator.verify({
    token,
    secret: user[0].twoFactorSecret,
  });

  if (isValid) {
    // Enable 2FA
    await db
      .update(devUsers)
      .set({ twoFactorEnabled: true })
      .where(eq(devUsers.id, userId));
  }

  return isValid;
}

// Audit Logging Function
export async function logAuditEvent(
  userId: string | null,
  action: string,
  resourceType: string,
  resourceId: string | null,
  oldData: any = null,
  newData: any = null,
  ipAddress?: string,
  userAgent?: string
): Promise<void> {
  try {
    await db.insert(auditLogs).values({
      userId,
      action,
      resourceType,
      resourceId,
      oldData,
      newData,
      ipAddress,
      userAgent,
    });
  } catch (error) {
    console.error('Failed to log audit event:', error);
  }
}

// Optional: Clean up expired sessions periodically
setInterval(cleanupExpiredSessions, 60 * 60 * 1000); // Every hour