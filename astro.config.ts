import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

import { hastExternalLinksPlugin } from "#/lib/external-links";
import { mdastLastModifiedPlugin } from "#/lib/last-modified";
import { pagefindIntegration } from "#/lib/pagefind";
import { mdastReadingTimePlugin } from "#/lib/reading-time";
import { hastUnwrapImagesPlugin } from "#/lib/unwrap-images";

export default defineConfig({
  site: "https://vhnam.github.io",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      weights: ["300 700"],
      subsets: ["latin", "latin-ext", "vietnamese"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: ["100 900"],
      subsets: ["latin", "latin-ext", "vietnamese"],
      fallbacks: ["monospace"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: ["100 800"],
      subsets: ["latin", "latin-ext", "vietnamese"],
      fallbacks: ["monospace"],
    },
  ],
  integrations: [
    mdx(),
    pagefindIntegration(),
    sitemap({
      filter: (page) =>
        !page.endsWith("/404") &&
        !page.endsWith("/404/") &&
        !page.endsWith("/rss.xml"),
      namespaces: {
        news: false,
        xhtml: false,
        video: false,
        image: false,
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: "slack-ochin",
        dark: "slack-dark",
      },
    },
    processor: satteri({
      mdastPlugins: [mdastReadingTimePlugin, mdastLastModifiedPlugin],
      hastPlugins: [hastUnwrapImagesPlugin, hastExternalLinksPlugin],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
