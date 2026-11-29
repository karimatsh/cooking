import { RecipeModel } from './recipe.model.js';

export type CreateRecipeInput = {
    title: string;
    servings: number;
    category: string;
    mainIngredient: string;
    ingredients: string[];
    steps: string[];
};

export async function getRecipes() {
    const recipes = await RecipeModel.find().sort({ _id: -1 });
    return recipes;
}

export async function getRecipeById(id: string) {
    const recipe = await RecipeModel.findById(id);
    return recipe;
}

export async function createRecipe( input: CreateRecipeInput ) {
    const recipe = await RecipeModel.create(input);
    return recipe;
}
