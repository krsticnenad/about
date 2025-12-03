import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app.tsx";
import { ChakraProvider } from "@chakra-ui/react";
import "./index.css";
import { system } from "./style/theme/config.ts";
import { Provider as StoreProvider } from "react-redux";
import { store } from "./store/index.ts";
import LoginDialog from "./components/features/dialogs/login/index.tsx";
import RegisterDialog from "./components/features/dialogs/register/index.tsx";
import { Toaster } from "./components/ui/toaster.tsx";
import { BrowserRouter as Router } from "react-router-dom";
import "./translation/i18n.ts";
import ForgotPasswordDialog from "./components/features/dialogs/forgot-password/index.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider store={store}>
      <ChakraProvider value={system}>
        <Router>
          <RegisterDialog />
          <LoginDialog />
          <ForgotPasswordDialog />
          <App />
          <Toaster />
        </Router>
      </ChakraProvider>
    </StoreProvider>
  </StrictMode>
);
