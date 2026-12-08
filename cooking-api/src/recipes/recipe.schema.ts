export const typeDefs = `#graphql
  type Recipe {
    id: ID!
    title: String!
    servings: Int!
    category: String!
    mainIngredient: String!
    ingredients: [String!]!
    steps: [String!]!
  }
  type RecipePage {
    items: [Recipe!]!
    nextCursor: ID
  }
  type Query {
    hello: String!
    recipe(id: ID!): Recipe
    recipes(limit: Int, cursor: ID): RecipePage!
  }
  input CreateRecipeInput {
  title: String!
  servings: Int!
  category: String!
  mainIngredient: String!
  ingredients: [String!]!
  steps: [String!]!
}

type Mutation {
  createRecipe(input: CreateRecipeInput!): Recipe!
}
`;