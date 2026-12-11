import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import { RecipeModel } from '../recipes/recipe.model.js';
import { UserModel } from '../users/user.model.js';
import { UserRecipeModel } from '../userRecipes/userRecipe.model.js';
import {hashPassword} from "../auth/password.js";

await connectDb();

// 1) Reset: bütün collection-ları boşalt
await Promise.all([
    RecipeModel.deleteMany({}),
    UserModel.deleteMany({}),
    UserRecipeModel.deleteMany({}),
]);

// 2) Recipes
const recipes = await RecipeModel.insertMany([
    {
        title: 'Mərci şorbası',
        servings: 4,
        category: 'soup',
        mainIngredient: 'mərci',
        ingredients: ['1 st qırmızı mərci', '1 soğan', '1 yerkökü', 'duz'],
        steps: ['Soğanı qovur', 'Mərci və yerkökünü əlavə et', '25 dəq bişir'],
    },
    {
        title: 'Çoban salatı',
        servings: 2,
        category: 'salad',
        mainIngredient: 'pomidor',
        ingredients: ['2 pomidor', '1 xiyar', '1 soğan'],
        steps: ['Hamısını doğra', 'Duz və yağ əlavə et'],
    },
]);
const [asimHash, karimatHash, adminHash] = await Promise.all([
    hashPassword("Asim2026"),
    hashPassword("Karimat2026"),
    hashPassword("!Admin2026"),
]);
// 3) Users
const users = await UserModel.insertMany([
    {
        name: 'Asim',
        email: 'asim@test.az',
        password: asimHash
    },
    {
        name: 'Karimat',
        email: 'karimat@test.az',
        password: karimatHash
    },
    {
        name: "Cooking Admin",
        email: "admin@test.az",
        role: "admin",
        password: adminHash
    }
]);


// 4) UserRecipes
const userRecipes = await UserRecipeModel.insertMany([
    {
        user: users[0]._id,
        recipe: recipes[0]._id,
        note:"5 deqiqe artiq bisir",
    },
    {
        user: users[0]._id,
        recipe: recipes[1]._id,
        note:"sarimsaq elave et",
    },
    {
        user: users[1]._id,
        recipe: recipes[0]._id,
        note:"soyuduqdan sonra blenderle",
    },
]);


console.log(`Seed: ${recipes.length} recipes, ${users.length} users, ${userRecipes.length} userRecipes`);
await mongoose.disconnect();


