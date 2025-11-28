import React from "react";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Reusable UI Components Demo</h1>
      <Page1 />
      <hr />
      <Page2 />
    </div>
  );
}

export default App;
