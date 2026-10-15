import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Allow all standard crawlers (search engines + AI agents)
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/portal",
          "/api/",
          "/_next/",
          "/admin",
        ],
      },
      // Explicitly allow Google crawler
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/portal", "/api/", "/_next/", "/admin"],
      },
      // Explicitly allow Bing crawler
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/portal", "/api/", "/_next/", "/admin"],
      },
      // Explicitly allow OpenAI/ChatGPT crawler
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      // Explicitly allow OpenAI search crawler
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      // Explicitly allow Anthropic/Claude crawler
      {
        userAgent: "anthropic-ai",
        allow: "/",
      },
      {
        userAgent: "Claude-Web",
        allow: "/",
      },
      // Explicitly allow Perplexity AI crawler
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
      // Explicitly allow Google Gemini/Bard crawler
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      // Explicitly allow Meta AI crawler
      {
        userAgent: "meta-externalagent",
        allow: "/",
      },
      // Explicitly allow Common Crawl (used by many AI training datasets)
      {
        userAgent: "CCBot",
        allow: "/",
      },
      // Explicitly allow Cohere AI crawler
      {
        userAgent: "cohere-ai",
        allow: "/",
      },
    ],
    sitemap: "https://www.hdm.edu.gh/sitemap.xml",
    host: "https://www.hdm.edu.gh",
  };
}