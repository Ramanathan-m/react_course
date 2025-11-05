import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
// import Counter from "./components/counter/Counter";
import Useeffect from "./components/useEffect/Useeffect";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <>
    <React.StrictMode>
      <App />
      {/* <Counter/> */}
      <Useeffect/>
    </React.StrictMode>
  </>
);
