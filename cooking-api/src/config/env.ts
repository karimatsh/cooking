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
};
