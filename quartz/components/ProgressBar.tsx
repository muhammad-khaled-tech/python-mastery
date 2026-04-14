import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const ProgressBar: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div class={`reading-progress ${displayClass ?? ""}`}>
      <div class="reading-progress-bar"></div>
    </div>
  )
}

ProgressBar.css = `
.progress-bar-container, #progress-bar, .reading-progress {
  position: fixed !important;
  top: 56px !important; left: 0 !important; right: 0 !important;
  height: 3px !important; z-index: 101 !important;
  background: transparent !important; pointer-events: none;
}

.reading-progress-bar, .progress-bar-fill, #reading-progress-bar {
  height: 100% !important; width: 0% !important;
  background: linear-gradient(90deg, #e73c4e, #bc8cff) !important;
  transition: width 0.1s linear !important;
  border-radius: 0 2px 2px 0;
}
`

ProgressBar.afterDOMLoaded = `
document.addEventListener("nav", () => {
  const bar = document.querySelector(".reading-progress-bar, #reading-progress-bar")
  if (!bar) return
  const update = () => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    bar.style.width = docHeight > 0 ? \`\${(scrollTop / docHeight) * 100}%\` : "0%"
  }
  window.addEventListener("scroll", update, { passive: true })
  window.addCleanup(() => window.removeEventListener("scroll", update))
  update()
})
`

export default (() => ProgressBar) satisfies QuartzComponentConstructor
