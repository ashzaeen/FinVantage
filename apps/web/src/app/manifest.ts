import type { MetadataRoute } from "next";

/** Makes the dashboard installable ("Add to Home Screen" / "Install App"). Colors match
 *  `--accent` and the light surface in globals.css. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FinVantage",
    short_name: "FinVantage",
    description: "Know what a purchase does to your goals, before you buy.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#544af7",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
