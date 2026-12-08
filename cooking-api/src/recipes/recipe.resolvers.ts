import mongoose from 'mongoose';
import {GraphQLError} from 'graphql';
import * as RecipeService from './recipe.service.js';
import {clampLimit} from "../common/pagination.js";

export const recipeResolvers = {
    Query: {
        recipe: async (_parent: unknown, {id}: { id: string }) => {
            if (!mongoose.isObjectIdOrHexString(id)) {
                throw new GraphQLError('Invalid recipe ID', {
                    extensions: {code: 'BAD_USER_INPUT'},
                });
            }

            return RecipeService.getRecipeById(id);
        },
        recipes: async (_parent: unknown, {limit, cursor}: { limit?: number | null, cursor?: string | null }) => {
            if (cursor && !mongoose.isObjectIdOrHexString(cursor)) {
                throw new GraphQLError('Invalid cursor', {
                    extensions: {code: 'BAD_USER_INPUT'},
                });
            }
            return RecipeService.getRecipes({limit: clampLimit(limit), cursor});
        }
    },
    Mutation: {
        createRecipe: async (_parent: unknown, {input}: { input: RecipeService.CreateRecipeInput }) => {
            return RecipeService.createRecipe(input);
        },
    },
};
