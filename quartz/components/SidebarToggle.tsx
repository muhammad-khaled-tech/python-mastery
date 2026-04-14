import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import sidebarToggleScript from "./scripts/sidebar.inline"
import { classNames } from "../util/lang"

const SidebarToggle: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div id="sidebar-toggle" class={classNames(displayClass, "sidebar-toggle")}>
      <button type="button" title="Toggle Sidebar" aria-label="Toggle Sidebar">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <line x1="9" x2="9" y1="3" y2="21" />
        </svg>
      </button>
    </div>
  )
}

SidebarToggle.afterDOMLoaded = sidebarToggleScript

export default (() => SidebarToggle) satisfies QuartzComponentConstructor
