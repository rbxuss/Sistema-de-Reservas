import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "../components/ThemeContext.jsx";
import { ToastProvider } from "../components/Toast.jsx";
import User from "./User.jsx";
import "../style.css";
import "../style/header.css";
import "../style/footer.css";
import "../style/sesion.css";
import "../accessibility.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <ToastProvider>
        <User />
      </ToastProvider>
    </ThemeProvider>
  </BrowserRouter>
);
