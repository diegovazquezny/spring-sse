import "./App.css";
import React, { type JSX } from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Dashboard from "./Dashboard";
import Login from "./Login";

interface Props {
  data: unknown;
  setPageName: (pageName: string) => void;
}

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

const Router = (pageName: string, props: Props) => {
  const routes: Record<string, JSX.Element> = {
    login: <Login setPageName={props.setPageName} />,
    homepage: <Dashboard />,
  };
  return routes[pageName] ?? routes.login;
};

function App() {
  const [pageName, setPageName] = React.useState("login");
  const { dataState, error, data } = useQuery(QUERY, {
    variables: {
      id: "book-1",
    },
  });

  console.log("Data state:", dataState, "Data:", data);

  if (error) return `Error! ${error.message}`;

  return (
    <div>
      {Router(pageName, { data, setPageName })}
    </div>
  );
}

export default App;
