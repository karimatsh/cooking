import {GraphQLError} from 'graphql';
import type {AppContext} from './context.js';
import type {UserDoc} from '../users/user.model.js';

export function requireUser(ctx: AppContext): UserDoc {
    if (!ctx.user) {
        throw new GraphQLError('Not authenticated', {
            extensions: {code: 'UNAUTHENTICATED', http: {status: 401}},
        });
    }
    return ctx.user;
}

export function requireAdmin(ctx: AppContext): UserDoc {
    const user = requireUser(ctx);
    if (user.role!=="admin") {
        throw new GraphQLError('Not authorized', {
            extensions: {code: 'FORBIDDEN', http: {status: 403}},
        });
    }
    return user;
}
