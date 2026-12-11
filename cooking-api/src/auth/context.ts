import type { Request } from 'express';
import { verifyToken } from './token.js';
import { UserModel, type UserDoc } from '../users/user.model.js';

export type AppContext = {
    user: UserDoc | null;
};

function getBearerToken(req: Request): string | null {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) return null;
    return header.slice('Bearer '.length);
}

export async function buildContext({ req }: { req: Request }): Promise<AppContext> {
    const token = getBearerToken(req);
    if (!token) return { user: null };

    const payload = verifyToken(token);
    if (!payload) return { user: null };

    const user = await UserModel.findById(payload.userId);
    return { user };
}
