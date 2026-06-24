import React from "react";
import ReactDom  from "react-dom/client";
import App from "./App";
import './styles/index.css'
import './styles/fonts.css'
import './styles/theme.css'

ReactDom.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)