import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import { ServerProvider } from "@/context/ServerContext";
import { UiProvider } from "@/context/UiContext";
import { router } from "@/routes/router";

export function App() {
  return (
    <AuthProvider>
      <ServerProvider>
        <UiProvider>
          <RouterProvider router={router} />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#1e293b",
                color: "#f8fafc",
                border: "1px solid #334155",
                borderRadius: "0.75rem",
              },
            }}
          />
        </UiProvider>
      </ServerProvider>
    </AuthProvider>
  );
}
