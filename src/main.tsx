import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";
import "./styles/index.css";
import { ErrorBoundary } from "./app/components/ErrorBoundary";
import { initAnalytics, initAppCheck } from "./app/firebase";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);


void initAnalytics();
void initAppCheck();
