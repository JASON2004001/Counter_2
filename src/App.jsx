import MyProject from "./components/MyProject";
import { useState } from "react";

function App() {
  let [count, setCount] = useState(0);

  function inc() {
    setCount(count + 1);
  }

  return (
    <>
      <div
        style={{
          margin: "20px auto",
          padding: "20px",
          border: "2px solid black",
          width: "200px",
          backgroundColor: "blueviolet",
          borderRadius: "10px",
          textAlign: "center",
          color: "white",
          fontFamily: "Arial, sans-serif",
        }}
      >
        counter {count}
      </div>

<button
  onClick={inc}
  style={{
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "10px 20px",
    marginTop: "10px",
    cursor: "pointer",
    borderRadius: "5px",
    fontSize: "16px",
    display: "block",       // makes button a block element
    margin: "10px auto",    // auto centers horizontally
  }}
>
  Click me
</button>

      <MyProject count={count} />
    </>
  );
}

export default App;
