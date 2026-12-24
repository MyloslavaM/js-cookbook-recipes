import express from "express";
import process from "node:process";
import { ApolloServer, gql } from "apollo-server-express";

const port = process.env.PORT || "3000";
const app = express();

const typeDefs = gql`
  type Query {
    hello: String
  }
`;

const resolvers = {
  Query: { hello: () => `Hello world` },
};

const server = new ApolloServer({ typeDefs, resolvers });
await server.start();
server.applyMiddleware({ app, path: "/" });

app.listen({ port }, () => console.log(`Listening on port ${port}!`));
