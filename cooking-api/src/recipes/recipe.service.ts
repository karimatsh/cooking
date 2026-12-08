import { RecipeModel } from './recipe.model.js';

export type CreateRecipeInput = {
    title: string;
    servings: number;
    category: string;
    mainIngredient: string;
    ingredients: string[];
    steps: string[];
};

type GetRecipesArgs = {
    limit: number;
    cursor?: string | null;
};

export async function getRecipes({ limit, cursor }: GetRecipesArgs) {
    const filter = cursor ? { _id: { $lt: cursor } } : {};

    const docs = await RecipeModel.find(filter)
        .sort({ _id: -1 })
        .limit(limit + 1);

    const hasMore = docs.length > limit;
    const items = hasMore ? docs.slice(0, limit) : docs;
    const last = items.at(-1);
    const nextCursor = hasMore && last ? String(last._id) : null;

    return { items, nextCursor };
}

export async function getRecipeById(id: string) {
    const recipe = await RecipeModel.findById(id);
    return recipe;
}

export async function createRecipe( input: CreateRecipeInput ) {
    const recipe = await RecipeModel.create(input);
    return recipe;
}
