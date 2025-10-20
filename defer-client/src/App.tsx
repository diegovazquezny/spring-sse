import "./App.css";
import React from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Dashboard from "./Dashboard";

const QUERY = gql`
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
`;

function App() {
  const { dataState, error, data } = useQuery(QUERY, {
    variables: {
      id: "book-1",
    },
  });

  console.log("dataState:", dataState);
  console.log("Data:", data);

  if (error) return `Error! ${error.message}`;
  if (dataState === "empty") return "Loading...";


  return (
    <div>
      <h1>Vite + React</h1>
      <Dashboard />
    </div>
  );
}

export default App;
