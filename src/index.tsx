import { render } from "preact"
import App from "./App"
import "./index.css"

render(<App />, document.getElementById("root")!)

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(new URL("sw.js", document.baseURI)).catch(() => {})
  })
}
