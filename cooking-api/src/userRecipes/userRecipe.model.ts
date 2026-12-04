import { Schema, model } from 'mongoose';

const userRecipeSchema = new Schema(
    {
        user: {type: Schema.Types.ObjectId, ref: 'User', required: true},
        recipe: {type: Schema.Types.ObjectId, ref: 'Recipe', required: true},
        note:{type: String, trim: true},
    },
    { timestamps: true },
);
userRecipeSchema.index({user: 1, recipe: 1}, {unique: true});
export const UserRecipeModel = model('UserRecipe', userRecipeSchema);
