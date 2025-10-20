import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import {
  Defer20220824Handler,
  GraphQL17Alpha2Handler,
} from "@apollo/client/incremental";
import { ApolloProvider } from "@apollo/client/react";

const uri = "http://localhost:8080/graphql";

const client = new ApolloClient({
  link: new HttpLink({ uri }),
  cache: new InMemoryCache(),
  incrementalHandler: new Defer20220824Handler(),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </StrictMode>
);
