import React, { useState, useEffect } from "react"
import { createRoot } from "react-dom/client"
import { Wimp } from "@shopg41/wimp"
import "@shopg41/wimp/style.css"

function App() {
  const [imageUrl, setImageUrl] = useState<string | undefined>(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get("url") || undefined
  })

  useEffect(() => {
    const handleMessage = (message: any) => {
      if (message.type === "IMAGE_CLICKED") {
        setImageUrl(message.payload)
      }
    }

    if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
      chrome.runtime.onMessage.addListener(handleMessage)
      return () => chrome.runtime.onMessage.removeListener(handleMessage)
    }
  }, [])

  return (
    <div style={{ width: "450px", height: "600px", overflow: "auto" }} className="custom-scrollbar">
      <Wimp initialImageUrl={imageUrl} isExtension={true} />
    </div>
  )
}

try {
  const root = createRoot(document.getElementById("app")!)
  root.render(<App />)
  console.log("Wimp rendered successfully in extension")
} catch (e) {
  console.error("React error:", e)
}
