import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Toaster } from "sonner"
import "./index.css"
import App from "./App.tsx"
import { LanguageProvider } from "@/contexts/language-context"

const THEME_STORAGE_KEY = "theme"

function initTheme() {
  const theme = "dark"

  document.documentElement.classList.toggle("dark", true)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // ignore
  }
}

initTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
      <Toaster richColors position="top-right" />
    </LanguageProvider>
  </StrictMode>,
)
