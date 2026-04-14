import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

/**
 * 🐍 Python & Django Elite Vault — Layout Configuration
 * Made by Mohamed Khaled | OSAD 46 — ITI
 */

// Components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.PageTitle(),
    Component.Search(),
    Component.Darkmode(),
    Component.SidebarToggle(),
    Component.ProgressBar(),
  ],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "GitHub ↗": "https://github.com/muhammad-khaled-tech",
      "OSAD 46 — ITI ↗": "https://iti.gov.eg",
    },
  }),
}

// Layout for regular content pages
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.DesktopOnly(
      Component.Explorer({
        title: "📂 المحتوى",
        folderClickBehavior: "collapse",
        folderDefaultState: "collapsed",
        useSavedState: true,
        mapFn: (node) => {
          if (node.slugSegment) {
             node.displayName = node.slugSegment.charAt(0).toUpperCase() + node.slugSegment.slice(1)
          }
          if (node.data?.filePath) {
            const name = node.data.filePath.split("/").pop()?.replace(/\.md$/, "")
            if (name) node.displayName = name
          }
        },
        sortFn: (a, b) => {
          const nameOrder = ["python", "django"]
          const aIndex = nameOrder.indexOf(a.slugSegment)
          const bIndex = nameOrder.indexOf(b.slugSegment)
          if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex
          if (aIndex !== -1) return -1
          if (bIndex !== -1) return 1
          return a.displayName.localeCompare(b.displayName, undefined, { numeric: true, sensitivity: "base" })
        },
      }),
    ),
  ],
  right: [
    // Graph() is REMOVED intentionally
    Component.DesktopOnly(Component.TableOfContents()),
    Component.DesktopOnly(Component.Backlinks()),
  ],
}

// Layout for folder/listing pages
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
  ],
  left: [
    Component.DesktopOnly(
      Component.Explorer({
        title: "📂 المحتوى",
        folderClickBehavior: "collapse",
        folderDefaultState: "collapsed",
        useSavedState: true,
        mapFn: (node) => {
          if (node.slugSegment) {
             node.displayName = node.slugSegment.charAt(0).toUpperCase() + node.slugSegment.slice(1)
          }
          if (node.data?.filePath) {
            const name = node.data.filePath.split("/").pop()?.replace(/\.md$/, "")
            if (name) node.displayName = name
          }
        },
        sortFn: (a, b) => {
          const nameOrder = ["python", "django"]
          const aIndex = nameOrder.indexOf(a.slugSegment)
          const bIndex = nameOrder.indexOf(b.slugSegment)
          if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex
          if (aIndex !== -1) return -1
          if (bIndex !== -1) return 1
          return a.displayName.localeCompare(b.displayName, undefined, { numeric: true, sensitivity: "base" })
        },
      }),
    ),
  ],
  right: [],
}
