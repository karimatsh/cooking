import bcrypt from 'bcrypt';
import {env} from "../config/env.js";

export async function hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, env.saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
}