import crypto from 'node:crypto';
import { Request, Response, NextFunction } from 'express';
import type { UserRole, UserAccount } from './store.js';

export interface AuthContext {
  userId: string;
  role: UserRole;
  email: string;
  fullName: string;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthContext;
    }
  }
}

const TOKEN_SECRET = process.env.AUTH_SECRET || 'aurelion-dev-hmac-secret-2027';

export function signSessionToken(user: UserAccount): string {
  const payload: AuthContext = {
    userId: user.id,
    role: user.role,
    email: user.email,
    fullName: user.fullName,
  };
  const b64 = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(b64).digest('base64url');
  return `${b64}.${sig}`;
}

export function verifySessionToken(token: string): AuthContext | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(b64).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    return JSON.parse(Buffer.from(b64, 'base64url').toString('utf-8')) as AuthContext;
  } catch {
    return null;
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.header('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.', code: 'UNAUTHORIZED' });
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const ctx = verifySessionToken(token);
  if (!ctx) {
    return res.status(401).json({ error: 'Invalid or expired session token.', code: 'UNAUTHORIZED' });
  }
  req.auth = ctx;
  next();
}

export function requireRole(allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.auth) {
      return res.status(401).json({ error: 'Authentication required', code: 'UNAUTHORIZED' });
    }
    if (!allowedRoles.includes(req.auth.role)) {
      return res.status(403).json({
        error: `Access denied for role ${req.auth.role}. You cannot view or review another role's workspace.`,
        code: 'FORBIDDEN',
      });
    }
    next();
  };
}
