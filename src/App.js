import React from "react";
import UserList from "./api/UserList";

function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Axios Users Example</h1>
      <UserList />
    </div>
  );
}

export default App;

