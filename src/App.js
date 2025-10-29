import React from "react";
const Button = React.lazy(() => import("app1/Button"))

function App() {
  return (
    <div className="App">
      <h2>App 2</h2>
      <Button />
    </div>
  );
}

export default App;
