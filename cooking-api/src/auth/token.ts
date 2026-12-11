import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.js';

type TokenPayload = {
    userId: string;
};

export function signToken(userId: string): string {
    return jwt.sign({ userId } satisfies TokenPayload, env.jwtSecret, {
        expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
    });
}

export function verifyToken(token: string): TokenPayload | null {
    try {
        const payload = jwt.verify(token, env.jwtSecret);
        if (typeof payload === 'string' || typeof payload.userId !== 'string') {
            return null;
        }
        return { userId: payload.userId };
    } catch {
        return null;
    }
}
