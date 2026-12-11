import 'dotenv/config';

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is missing`);
    }
    return value;
}

export const env = {
    mongoUri: requireEnv('MONGODB_URI'),
    port: Number(process.env.PORT ?? 4000),
    jwtSecret: requireEnv('JWT_SECRET'),
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
    saltRounds: Number(process.env.SALT_ROUNDS ?? '10'),
};
