import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import FormPage from "./FormPage";
import QRPage from "./QRPage";
import ResetPassword from "./ResetPassword";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/form" element={<FormPage />} />
      <Route path="/qr" element={<QRPage />} />
      <Route path="/reset" element={<ResetPassword />} />
    </Routes>
  </BrowserRouter>
);