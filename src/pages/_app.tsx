import type { AppProps } from "next/app";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { GlobalStyle } from "@/styles/globalStyles";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
