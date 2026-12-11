export const authTypeDefs = `#graphql
  enum Role { ADMIN USER }
  type User {
    id: ID!
    name: String!
    email: String!
    role: Role!
  }
  type AuthPayload {
    token: String!
    user: User!
  }
  extend type Query {
    me: User
  }
  input RegisterInput {
    name: String!
    email: String!
    password: String!
  }
  input LoginInput {
    email: String!
    password: String!
  }
  extend type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
  }
`;