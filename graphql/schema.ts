export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    profile: Student
  }

  type Student {
    id: ID!
    rollNo: String!
    department: String!
    year: Int!
    phone: String!
    address: String!
    dob: String!
    imageUrl: String
    userId: ID!
    user: User!
  }

  type AuthResponse {
    token: String!
    user: User!
  }

  type Query {
    me: User
    myProfile: Student
    profile(id: ID!): Student
  }

  type Mutation {
    register(
      name: String!
      email: String!
      password: String!
    ): User

    login(
      email: String!
      password: String!
    ): AuthResponse

    logout: Boolean

    createProfile(
      rollNo: String!
      department: String!
      year: Int!
      phone: String!
      address: String!
      dob: String!
      imageUrl: String
    ): Student

    updateProfile(
      name: String
      phone: String
      address: String
      department: String
      year: Int
      dob: String
      imageUrl: String
    ): Student

    deleteProfile: Boolean
  }
`;
