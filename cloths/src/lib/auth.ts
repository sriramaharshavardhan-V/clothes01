import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'showroom-premium-luxury-secret-key-2026';

export interface JWTPayload {
  userId: string;
  email?: string;
  name: string;
  role: 'salesperson' | 'customer';
  customerNumber?: string;
}

/**
 * Sign a JWT session token.
 */
export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

/**
 * Verify a JWT session token.
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (err) {
    console.error("JWT Verification failed:", err);
    return null;
  }
}

/**
 * Parse cookies from an incoming request headers.
 */
export function getCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(';');
  for (let cookie of cookies) {
    const [key, value] = cookie.trim().split('=');
    if (key === name) {
      return decodeURIComponent(value);
    }
  }
  return null;
}
