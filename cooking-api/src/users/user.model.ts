import { Schema, model, type HydratedDocument, type InferSchemaType } from 'mongoose';

const roles = ['admin', 'user'];

const userSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            unique: true,
        },
        password: { type: String, required: true, select: false },
        role: { type: String, enum: roles, default: 'user' },
    },
    { timestamps: true },
);

export const UserModel = model('User', userSchema);
export type UserDoc = HydratedDocument<InferSchemaType<typeof userSchema>>;
