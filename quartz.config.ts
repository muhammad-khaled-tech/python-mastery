import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * 🐍 Python & Django Elite Vault
 * Quartz 4 Configuration
 * Theme: GitHub Dark | Locale: ar-EG (RTL)
 * Made by Mohamed Khaled | OSAD 46 — ITI
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "🐍 Elite Vault",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "ar-EG",
    baseUrl: "muhammad-khaled-tech.github.io/python-mastery",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "IBM Plex Sans Arabic",
        body: "IBM Plex Sans Arabic",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#fafbfc",
          lightgray: "#e1e4e8",
          gray: "#8b949e",
          darkgray: "#24292f",
          dark: "#1f2328",
          secondary: "#e73c4e",
          tertiary: "#ff4d5e",
          highlight: "rgba(231, 60, 78, 0.12)",
          textHighlight: "rgba(231, 60, 78, 0.20)",
        },
        darkMode: {
          light: "#0d1117",
          lightgray: "#30363d",
          gray: "#8b949e",
          darkgray: "#e6edf3",
          dark: "#e6edf3",
          secondary: "#e73c4e",
          tertiary: "#ff4d5e",
          highlight: "rgba(231, 60, 78, 0.12)",
          textHighlight: "rgba(231, 60, 78, 0.20)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents({ maxDepth: 4 }),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
      Plugin.SyntaxHighlighting({
        theme: {
          dark: "tokyo-night",
          light: "github-light",
        },
        keepBackground: true,
      }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
