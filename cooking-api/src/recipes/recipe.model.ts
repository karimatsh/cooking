import { Schema, model } from 'mongoose';

const categories = ['breakfast', 'soup', 'main', 'salad', 'dessert'];

const recipeSchema = new Schema({
    title: { type: String, required: true, trim: true },
    servings: {
        type: Number,
        required: true,
        min: 1,
        validate: Number.isInteger,
    },
    category: { type: String, required: true, enum: categories },
    mainIngredient: { type: String, required: true, trim: true },
    ingredients: {
        type: [{ type: String, required: true, trim: true }],
        validate: (items: string[]) => items.length > 0,
    },
    steps: {
        type: [{ type: String, required: true, trim: true }],
        validate: (items: string[]) => items.length > 0,
    },
});

export const RecipeModel = model('Recipe', recipeSchema);