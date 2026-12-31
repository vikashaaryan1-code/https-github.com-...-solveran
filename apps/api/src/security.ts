import { Request, Response, NextFunction } from 'express';

const requestBuckets = new Map<string, { count: number; resetAt: number }>();
const loginFailures = new Map<string, { count: number; lockedUntil: number }>();

/**
 * Security Headers (Helmet-equivalent) + Anti-Clickjacking + Anti-MIME-Sniffing
 */
export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.removeHeader('X-Powered-By');
  next();
}

/**
 * Sliding-window Rate Limiter & Automated Bot Scraper Guard
 */
export function rateLimiter(maxRequests = 150, windowMs = 60_000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ua = (req.header('user-agent') || '').toLowerCase();
    if (/sqlmap|nikto|nessus|masscan|nmap|scrapy|httrack/i.test(ua)) {
      return res.status(403).json({ error: 'Automated scraping or security scanning blocked', code: 'BOT_BLOCKED' });
    }

    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const bucket = requestBuckets.get(ip);

    if (!bucket || now > bucket.resetAt) {
      requestBuckets.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    bucket.count += 1;
    if (bucket.count > maxRequests) {
      return res.status(429).json({ error: 'Rate limit exceeded. Slow down.', code: 'RATE_LIMITED' });
    }
    next();
  };
}

/**
 * Brute-Force Login Lockout Protection (5 failed attempts -> 15 min lockout)
 */
export function checkLoginLockout(key: string): { locked: boolean; retryAfterSec?: number } {
  const rec = loginFailures.get(key);
  if (!rec) return { locked: false };
  const now = Date.now();
  if (rec.lockedUntil > now) {
    return { locked: true, retryAfterSec: Math.ceil((rec.lockedUntil - now) / 1000) };
  }
  return { locked: false };
}

export function recordLoginFailure(key: string): void {
  const now = Date.now();
  const rec = loginFailures.get(key) || { count: 0, lockedUntil: 0 };
  rec.count += 1;
  if (rec.count >= 5) {
    rec.lockedUntil = now + 15 * 60_000;
    rec.count = 0;
  }
  loginFailures.set(key, rec);
}

export function clearLoginFailures(key: string): void {
  loginFailures.delete(key);
}

/**
 * Prototype-pollution & XSS Payload Sanitizer
 */
export function sanitizeBody(req: Request, _res: Response, next: NextFunction) {
  if (req.body && typeof req.body === 'object') {
    req.body = cleanValue(req.body);
  }
  next();
}

function cleanValue(val: unknown): unknown {
  if (typeof val === 'string') {
    return val.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').replace(/javascript:/gi, '');
  }
  if (Array.isArray(val)) {
    return val.map(cleanValue);
  }
  if (val && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      out[k] = cleanValue(v);
    }
    return out;
  }
  return val;
}
