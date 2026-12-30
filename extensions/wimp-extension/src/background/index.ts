declare const browser: typeof chrome.runtime & typeof chrome;

browser.runtime.onInstalled.addListener(() => {
  console.log("wimp Image Editor installed")
})

import { setupMessageListeners } from "./messaging"

setupMessageListeners()
