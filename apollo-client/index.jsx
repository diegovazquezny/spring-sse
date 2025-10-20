import React from "react";
import * as ReactDOM from "react-dom/client";
import { ApolloClient, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import App from "./App";

const uri = "http://localhost:8080/graphql";

const client = new ApolloClient({
  link: new HttpLink({ uri }),
  cache: new InMemoryCache(),
});

client
  .query({
    query: gql`
      query bookDetails($id: ID) {
        bookById(id: $id) {
          id
          name
          pageCount
          ...AuthorFragment @defer
          ...PublisherFragment @defer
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

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>
);
