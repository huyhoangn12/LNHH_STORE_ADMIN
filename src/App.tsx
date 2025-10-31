import "./app/api";
import { BrowserRouter } from "react-router-dom";
import LNHHStoreRouter from "./app/router";
import { SnackbarProvider } from "notistack";

import "bootstrap/dist/css/bootstrap.min.css";
// import "./assets/css/metis-menu.css";
import "./assets/css/style.css";
import "./App.css";
import "./index.css";

import $ from "jquery";
import "bootstrap";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
window.jQuery = window.$ = $;
import "metismenu";

import "./assets/js/dashboard_init.js";
import "./assets/js/custom.js";

function App() {
  return (
    <BrowserRouter>
      <SnackbarProvider
        maxSnack={4}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <LNHHStoreRouter />
      </SnackbarProvider>
    </BrowserRouter>
  );
}

// src/types/global.d.ts
export {};

declare global {
  interface Window {
    jQuery: any; // Hoặc dùng kiểu cụ thể nếu bạn muốn chặt chẽ hơn
    $: any;
  }
}

export default App;
