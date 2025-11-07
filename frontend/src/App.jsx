import { useEffect, useState } from "react";
import "./App.css";

const url = "http//localhost:3000";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    const fetch = async () => {
      const resp = await fetch(`${url}/api/message`);
      const respData = await resp.json();
      setData(respData);
    };
    fetch();
  }, []);

  return (
    <>
      <h1>Welcome to Chai Code</h1>
      <h2>Data: {data}</h2>
    </>
  );
}

export default App;
