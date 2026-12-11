import {UserModel, type UserDoc} from '../users/user.model.js';
import {hashPassword, verifyPassword} from './password.js';
import {signToken} from './token.js';
import {GraphQLError} from "graphql";
import mongoose from "mongoose";

export type AuthResult = { token: string; user: UserDoc };

export type LoginArgs = { email: string; password: string };

export type RegisterArgs = { name: string; email: string; password: string };

// User tapılmayanda da bcrypt.compare işləsin deyə saxta hash.
// Bir dəfə, modul yüklənəndə yaradılır.
const dummyHashPromise = hashPassword('timing-attack-dummy-password');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function login({email, password}: LoginArgs): Promise<AuthResult | null> {
    const user = await UserModel.findOne({email}).select('+password');

    // User yoxdursa da compare edirik: cavab müddəti eyni olsun.
    const hash = user?.password ?? (await dummyHashPromise);
    const isValid = await verifyPassword(password, hash);

    if (!user || !isValid) return null;

    return {token: signToken(String(user._id)), user};
}

export async function register({name, email, password}: RegisterArgs): Promise<AuthResult> {
    if (name.trim().length < 1) {
        throw new GraphQLError('Name cannot be empty', {
            extensions: {code: 'BAD_USER_INPUT', http: {status: 400}},
        });
    }
    if (email.trim().length < 1) {
        throw new GraphQLError('Email cannot be empty', {
            extensions: {code: 'BAD_USER_INPUT', http: {status: 400}},
        });
    }
    if (!EMAIL_REGEX.test(email.trim())) {
        throw new GraphQLError('Email format is invalid', {
            extensions: {code: 'BAD_USER_INPUT', http: {status: 400}},
        });
    }
    if (password.length < 8) {
        throw new GraphQLError("Password must be at least 8 characters", {
            extensions: {code: "BAD_USER_INPUT", http: {status: 400}}
        })
    }
    const hashedPassword = await hashPassword(password);
    try {
        const user = await UserModel.create({name, email, password: hashedPassword, role: 'user'});
        return {token: signToken(String(user._id)), user};
    } catch (err) {
        if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
            throw new GraphQLError("User already exists", {extensions: {code: "BAD_USER_INPUT", http: {status: 400}}});
        }
        throw err;
    }
}