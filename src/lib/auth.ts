import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { io } from 'next/cache';
import type { NextResponse } from 'next/server';

export const AUTH_COOKIE = 'auth-token';
const SESSION_SECONDS = 60 * 60 * 24 * 7;

/**
 * The secret that signs login tokens. On the live sites it must be set: a guessable
 * fallback would let anyone forge a login. Local development may use a dev-only value.
 */
function jwtSecret(): string {
    const secret = process.env.JWT_SECRET?.trim();
    if (secret) return secret;
    if (process.env.NODE_ENV === 'production') {
        throw new Error('JWT_SECRET is not set. Add it to the environment variables.');
    }
    return 'dev-only-secret-not-for-production';
}

/** Puts the login token in a cookie that scripts cannot read and that is sent only over HTTPS on the live sites. */
export function setAuthCookie(response: NextResponse, token: string): void {
    response.cookies.set(AUTH_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: SESSION_SECONDS,
        path: '/',
    });
}

export interface JWTPayload {
    userId: string;
    username: string;
    role: string;
}

export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
}

export function createToken(payload: JWTPayload): string {
    return jwt.sign(payload, jwtSecret(), { algorithm: 'HS256', expiresIn: SESSION_SECONDS });
}

export function verifyToken(token: string): JWTPayload | null {
    try {
        return jwt.verify(token, jwtSecret(), { algorithms: ['HS256'] }) as JWTPayload;
    } catch {
        return null;
    }
}

export async function getCurrentUser(): Promise<JWTPayload | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE)?.value;
    if (!token) return null;
    // Checking the token's expiry reads the current time, which must happen per request, not in a prerender.
    await io();
    return verifyToken(token);
}
