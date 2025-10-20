import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { Defer20220824Handler } from "@apollo/client/incremental";

const uri = "http://localhost:8080/graphql";

const client = new ApolloClient({
  link: new HttpLink({ uri }),
  cache: new InMemoryCache(),
  // incrementalHandler: new Defer20220824Handler(),
});

client
  .query({
    query: gql`
      query bookDetails($id: ID) {
        bookById(id: $id) {
          id
          name
          pageCount
          ...AuthorFragment
          ...PublisherFragment
        }
      }

      fragment AuthorFragment on Book {
        author {
          id
          firstName
          lastName
        }
      }

      fragment PublisherFragment on Book {
        publisher {
          id
          name
        }
      }
    `,
    variables: { id: "book-1" },
  })
  .then((result) => console.log(result));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
