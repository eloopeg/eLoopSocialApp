import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AuthContextProvider from "./components/Context/AuthContextProvider.tsx";
import UserProfileContextProvider from "./components/Context/UserProfileContextProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthContextProvider>
      <UserProfileContextProvider>
        <App />
      </UserProfileContextProvider>
    </AuthContextProvider>
  </StrictMode>,
);
