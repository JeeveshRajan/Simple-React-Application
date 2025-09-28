import React from "react";

function App() {
  const items = ["React", "JavaScript", "CSS"];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Tech List</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li> // using index as key for simplicity
        ))}
      </ul>
    </div>
  );
}

export default App;
