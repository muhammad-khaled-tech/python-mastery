const SIDEBAR_STORAGE_KEY = "sidebar-collapsed"

function toggleSidebar() {
  const root = document.getElementById("quartz-root")
  if (!root) return

  const isCollapsed = root.classList.toggle("sidebar-left-collapsed")
  localStorage.setItem(SIDEBAR_STORAGE_KEY, isCollapsed ? "true" : "false")
  
  // Dispatch event for other components if needed
  window.dispatchEvent(new CustomEvent("sidebarToggle", { detail: { collapsed: isCollapsed } }))
}

document.addEventListener("nav", () => {
  const root = document.getElementById("quartz-root")
  const toggleBtn = document.getElementById("sidebar-toggle")
  if (!root || !toggleBtn) return

  // Restore state
  const savedState = localStorage.getItem(SIDEBAR_STORAGE_KEY)
  if (savedState === "true") {
    root.classList.add("sidebar-left-collapsed")
  }

  toggleBtn.addEventListener("click", toggleSidebar)
})
