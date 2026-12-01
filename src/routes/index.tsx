import { createFileRoute } from "@tanstack/react-router";

import portfolioCss from "../portfolio/portfolio.css?url";
import { Portfolio } from "../portfolio/Portfolio";

const TITLE = "Terrence Cleveland — Fendi Frost";
const DESCRIPTION =
  "Terrence Cleveland, artist name Fendi Frost, builds working AI tools for an auto shop, a credit practice, a clothing line, and a music career. Portfolio for the OpenAI OpenWorks Austin review.";
const OG_DESCRIPTION =
  "Working software for a garage, a credit practice, a clothing line, and a music career. Built with AI, taught in plain language.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "color-scheme", content: "dark" },
      { name: "theme-color", content: "#0b0b0d" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: OG_DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,620;1,9..144,500&family=Outfit:wght@360;500;580&display=swap",
      },
      { rel: "stylesheet", href: portfolioCss },
    ],
  }),
  component: Portfolio,
});
