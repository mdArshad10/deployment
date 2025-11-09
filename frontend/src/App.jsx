import { useEffect, useState } from "react";
import "./App.css";

const url = "https://210.79.129.152:3000";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      console.log("Fetching from:", `${url}/api/message`);
      const resp = await fetch(`${url}/api/message`);
      const respData = await resp.json();
      console.log(respData);
      setData(respData.message);
    };
    fetchData();
  }, []);

  return (
    <>
      <h1>Welcome to Chai Code</h1>
      <h2>Data: {data}</h2>
    </>
  );
}

export default App;
