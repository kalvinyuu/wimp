const INJECTED_ATTR = "data-wimp-injected"
const BUTTON_ID = "wimp-edit-btn"

interface ImageElement {
  element: HTMLImageElement
  button: HTMLButtonElement
}

const trackedImages: Map<HTMLImageElement, ImageElement> = new Map()
let observer: MutationObserver | null = null

function init() {
  scanImages()
  observeChanges()
  document.addEventListener("click", handleDocumentClick, true)
}

function scanImages() {
  const images = document.querySelectorAll("img")
  images.forEach(processImage)
}

function observeChanges() {
  observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as Element
          if (element.tagName === "IMG") {
            processImage(element as HTMLImageElement)
          }
          element.querySelectorAll?.("img").forEach(processImage)
        }
      })
    })
  })
  
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"]
  })
}

function processImage(img: HTMLImageElement) {
  if (img.hasAttribute(INJECTED_ATTR)) return
  if (!isValidImage(img)) return
  
  img.setAttribute(INJECTED_ATTR, "true")
  
  const button = createEditButton(img)
  positionButton(img, button)
  
  trackedImages.set(img, { element: img, button })
  
  window.addEventListener("resize", () => positionButton(img, button))
  window.addEventListener("scroll", () => positionButton(img, button), { passive: true })
}

function isValidImage(img: HTMLImageElement): boolean {
  const width = img.naturalWidth || img.width
  const height = img.naturalHeight || img.height
  
  if (width < 50 || height < 50) return false
  if (img.src.startsWith("data:")) return false
  if (img.style.display === "none" || img.hidden) return false
  
  const rect = img.getBoundingClientRect()
  if (rect.width < 50 || rect.height < 50) return false
  
  return true
}

function createEditButton(img: HTMLImageElement): HTMLButtonElement {
  const button = document.createElement("button")
  button.id = BUTTON_ID
  button.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>`
  button.title = "Edit with wimp"
  button.style.cssText = `
    position: absolute;
    z-index: 2147483647;
    padding: 6px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s, transform 0.2s;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  `
  
  button.addEventListener("click", (e) => {
    e.preventDefault()
    e.stopPropagation()
    openEditor(img.src)
  })
  
  document.body.appendChild(button)
  return button
}

function positionButton(img: HTMLImageElement, button: HTMLButtonElement) {
  const rect = img.getBoundingClientRect()
  const buttonSize = 28
  
  if (rect.width < 50 || rect.height < 50) {
    button.style.display = "none"
    return
  }
  
  button.style.display = "flex"
  button.style.left = `${rect.right - buttonSize - 4 + window.scrollX}px`
  button.style.top = `${rect.top + 4 + window.scrollY}px`
}

function handleDocumentClick(e: MouseEvent) {
  const target = e.target as HTMLElement
  
  if (target.closest(`#${BUTTON_ID}`)) return
  
  trackedImages.forEach(({ element, button }) => {
    const rect = element.getBoundingClientRect()
    const isHovering = (
      e.clientX >= rect.left && e.clientX <= rect.right &&
      e.clientY >= rect.top && e.clientY <= rect.bottom
    )
    
    button.style.opacity = isHovering ? "1" : "0"
    button.style.pointerEvents = isHovering ? "auto" : "none"
    button.style.transform = isHovering ? "scale(1.1)" : "scale(1)"
  })
}

function openEditor(imageUrl: string) {
  chrome.runtime.sendMessage({
    target: "background",
    type: "OPEN_EDITOR",
    payload: imageUrl
  })
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init)
} else {
  init()
}
