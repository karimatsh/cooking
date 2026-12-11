import {GraphQLError} from 'graphql';
import type {AppContext} from './context.js';
import * as AuthService from "./auth.service.js";

export const authResolvers = {
    Query: {
        me: async (_parent: unknown, _args: unknown, ctx: AppContext) => {

            return ctx.user;
        },
    },
    Mutation: {
        login: async (_parent: unknown, {input}: { input: AuthService.LoginArgs }) => {
            const authResult = await AuthService.login(input);

            if (authResult === null) {
                throw new GraphQLError('Email or password invalid', {
                    extensions: {code: 'BAD_USER_INPUT'},
                });
            }

            return authResult;
        },
        register: async (_parent: unknown, {input}: { input: AuthService.RegisterArgs }) => {
            return await AuthService.register(input);
        },
    },
    Role: {
        ADMIN: "admin",
        USER: "user",
    }
};
