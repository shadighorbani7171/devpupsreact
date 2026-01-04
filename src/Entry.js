import { jsx as _jsx } from "react/jsx-runtime";
import ReactDOM from "react-dom/client";
import { StrictMode } from "react";
import { App } from "./App.jsx";
import "./app.css";
const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(_jsx(StrictMode, { children: _jsx(App, {}) }));
