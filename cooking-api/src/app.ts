import express from "express";
import {typeDefs} from "./recipes/recipe.schema.js";
import {authTypeDefs} from "./auth/auth.schema.js";
import {ApolloServer} from "@apollo/server";
import {recipeResolvers} from "./recipes/recipe.resolvers.js";
import {expressMiddleware} from "@as-integrations/express5";
import {buildContext, type AppContext} from "./auth/context.js";
import {authResolvers} from "./auth/auth.resolvers.js";

export async function createApp() {
    const app = express();
    app.get("/health", (_req, res) => {
        res.json({status: 'ok'});
    });
    const resolvers = {
        Query: {
            hello: () => 'Salam, Cooking API!',
            ...recipeResolvers.Query,
            ...authResolvers.Query,
        },
        Mutation: {...recipeResolvers.Mutation, ...authResolvers.Mutation},
        Role: authResolvers.Role,
    };

    const apollo = new ApolloServer<AppContext>({typeDefs: [typeDefs, authTypeDefs], resolvers});
    await apollo.start();

    app.use('/graphql', express.json(), expressMiddleware(apollo, {context: buildContext}));
    return app;
}