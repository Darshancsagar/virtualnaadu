import "@/styles/globals.css";
import "leaflet/dist/leaflet.css";
import type { AppProps } from "next/app";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Alert, Snackbar } from "@mui/material";
import theme from "../../theme";
import Navbar from "@/components/Navbar";

declare global {
  interface Window {
    gtag: Function;
  }
}

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [isOffline, setIsOffline] = useState(false);

  // Register the offline service worker (production builds only).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch((err) => {
      console.warn("Service worker registration failed", err);
    });
  }, []);

  // Let visitors know when they are browsing from saved pages.
  useEffect(() => {
    const update = () => setIsOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => {
    // Track page views
    const handleRouteChange = (url: string) => {
      if (typeof window.gtag !== "undefined") {
        window.gtag("pageview", {
          page_path: url,
          page_title: document.title,
        });
      }
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <Component {...pageProps} />
      <Snackbar
        open={isOffline}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="warning" variant="filled" sx={{ width: "100%" }}>
          You're offline. Showing saved pages; live weather and videos need a connection.
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
