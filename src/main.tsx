/**
 * main.tsx
 * ---------
 * The very first file that runs. It takes our <App /> component and
 * attaches it to the <div id="root"> from index.html — this is the
 * moment our app actually appears on screen.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
