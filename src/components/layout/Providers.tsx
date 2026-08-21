"use client";

import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

type ThemePreference = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "theme";

function resolveTheme(preference: ThemePreference): boolean {
  if (preference === "dark") return true;
  if (preference === "light") return false;
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function applyTheme(preference: ThemePreference) {
  const isDark = resolveTheme(preference);
  document.documentElement.classList.toggle("dark", isDark);
}

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemePreference | null;
    const preference: ThemePreference =
      stored === "light" || stored === "dark" || stored === "system"
        ? stored
        : "system";

    applyTheme(preference);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const current = localStorage.getItem(THEME_STORAGE_KEY) as ThemePreference | null;
      if (!current || current === "system") {
        applyTheme("system");
      }
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#ffffff",
            color: "#171717",
            border: "1px solid #eeeeee",
            borderRadius: "0.75rem",
            boxShadow:
              "0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.06)",
            fontSize: "0.875rem",
            fontWeight: 500,
          },
          success: {
            iconTheme: {
              primary: "#4caf50",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#f44336",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </>
  );
}
