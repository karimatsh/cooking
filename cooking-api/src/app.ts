import express from "express";
import {typeDefs} from "./recipes/recipe.schema.js";
import {ApolloServer} from "@apollo/server";
import {recipeResolvers} from "./recipes/recipe.resolvers.js";
import {expressMiddleware} from "@as-integrations/express5";

export async function createApp() {
    const app = express();
    app.get("/health", (_req, res) => {
        res.json({status: 'ok'});
    });
    const resolvers = {
        Query: {
            hello: () => 'Salam, Cooking API!',
            ...recipeResolvers.Query
        },
        Mutation: recipeResolvers.Mutation
    };

    const apollo = new ApolloServer({typeDefs, resolvers});
    await apollo.start();

    app.use('/graphql', express.json(), expressMiddleware(apollo));
    return app;
}