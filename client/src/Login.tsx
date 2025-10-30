import { useState } from "react";

interface LoginProps {
  setPageName: (pageName: string) => void;
}

function LoadingSpinner() {
  return <h1>Loading...</h1>;
}

export default function Login(props: LoginProps) {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    console.log("Event:", e);
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify({
        name: ["Salvatore Sanfilippo"],
      }),
    };

    fetch("http://localhost:8080/api/redis/push", requestOptions)
      .then((response) => response.text())
      .then((result) => console.log(result))
      .catch((error) => console.error(error));

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      props.setPageName("homepage");
    }, 2000);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <form
        action=""
        method="get"
        className="form-example"
        onSubmit={handleLogin}
      >
        <div className="form-example">
          <label htmlFor="username">Username: </label>
          <input type="text" name="username" id="username" required />
        </div>
        <div className="form-example">
          <label htmlFor="password">Password: </label>
          <input type="password" name="password" id="password" required />
        </div>
        <div className="form-example">
          <input type="submit" value="Login" />
        </div>
      </form>
    </div>
  );
}
