import mongoose from 'mongoose';
import { GraphQLError } from 'graphql';
import * as RecipeService from './recipe.service.js';

export const recipeResolvers = {
    Query: {
        recipe: async (_parent: unknown, { id }: { id: string }) => {
            if (!mongoose.isObjectIdOrHexString(id)) {
                throw new GraphQLError('Invalid recipe ID', {
                    extensions: { code: 'BAD_USER_INPUT' },
                });
            }

            return RecipeService.getRecipeById(id);
        },
    },
    Mutation: {
        createRecipe: async (_parent: unknown, { input }: { input: RecipeService.CreateRecipeInput }) => {
            return RecipeService.createRecipe(input);
        },
    },
};
