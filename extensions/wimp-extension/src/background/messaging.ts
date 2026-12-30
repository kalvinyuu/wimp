declare const browser: typeof chrome.runtime & typeof chrome;

import { MESSAGE_TYPES } from "../shared/constants"
import type { CanvasOperation, CanvasResult, ExtensionMessage, DriveMessage } from "../shared/types"
import { GoogleDriveService } from "./google-drive"

let driveService: GoogleDriveService | null = null
let canvasWorker: Worker | null = null
let isFirefox = false

function getDriveService(): GoogleDriveService {
  if (!driveService) {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_CLIENT_ID.apps.googleusercontent.com"
    driveService = new GoogleDriveService(clientId)
  }
  return driveService
}

function detectBrowser(): boolean {
  const ua = navigator.userAgent
  return ua.includes("Firefox") || ua.includes("FxiOS")
}

async function getCanvasWorker(): Promise<Worker | null> {
  if (canvasWorker) return canvasWorker

  isFirefox = detectBrowser()

  if (isFirefox) {
    const url = browser.runtime.getURL("worker/canvas-worker.js")
    canvasWorker = new Worker(url)
    return canvasWorker
  }

  return null
}

export async function setupMessageListeners() {
  browser.runtime.onMessage.addListener(handleMessage)
}

async function handleMessage(
  message: ExtensionMessage | CanvasOperation | DriveMessage,
  sender: browser.Runtime.MessageSender
): Promise<unknown> {
  const target = (message as ExtensionMessage).target

  switch ((message as ExtensionMessage).type || target) {
    case MESSAGE_TYPES.CANVAS_OPERATION:
      return handleCanvasOperation(message as CanvasOperation, sender)

    case MESSAGE_TYPES.DRIVE_AUTHORIZE:
      return handleDriveAuthorize()

    case MESSAGE_TYPES.DRIVE_LIST_FILES:
      return handleDriveListFiles(message as DriveMessage)

    case MESSAGE_TYPES.DRIVE_OPEN_FILE:
      return handleDriveOpenFile(message as DriveMessage)

    case MESSAGE_TYPES.DRIVE_SAVE_FILE:
      return handleDriveSaveFile(message as DriveMessage)

    case MESSAGE_TYPES.OPEN_EDITOR:
      return handleOpenEditor(message as ExtensionMessage, sender)

    case MESSAGE_TYPES.OPEN_POPUP:
      return handleOpenPopup()

    default:
      console.warn("Unknown message type:", message)
      return { success: false, error: "Unknown message type" }
  }
}

async function handleCanvasOperation(
  operation: CanvasOperation,
  sender: browser.Runtime.MessageSender
): Promise<CanvasResult> {
  try {
    const worker = await getCanvasWorker()

    if (worker && isFirefox) {
      return new Promise((resolve) => {
        const handler = (e: MessageEvent) => {
          worker.removeEventListener("message", handler)
          resolve(e.data as CanvasResult)
        }
        worker.addEventListener("message", handler)
        worker.postMessage({
          id: operation.id,
          type: operation.type,
          data: operation.data
        })
      })
    }

    // Chrome: Use offscreen document
    const contexts = await browser.runtime.getContexts({
      contextTypes: ["OFFSCREEN_DOCUMENT"] as any,
      documentUrls: [browser.runtime.getURL("offscreen/offscreen.html")]
    })

    if (contexts.length === 0) {
      await (browser as any).offscreen.createDocument({
        url: "offscreen/offscreen.html",
        reasons: ["BLOBS", "DOM_PARSER", "WORKERS"],
        justification: "Canvas operations for image editing"
      })
    }

    const response = await browser.runtime.sendMessage({
      target: "offscreen",
      operation
    })

    return response as CanvasResult
  } catch (error) {
    console.error("Canvas operation failed:", error)
    return {
      id: operation.id,
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    }
  }
}

async function handleDriveAuthorize() {
  try {
    const service = getDriveService()
    await service.authorize()
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Authorization failed"
    }
  }
}

async function handleDriveListFiles(message: DriveMessage) {
  try {
    const service = getDriveService()
    const files = await service.listFiles(message.data as string | undefined)
    return { success: true, files }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to list files"
    }
  }
}

async function handleDriveOpenFile(message: DriveMessage) {
  try {
    const service = getDriveService()
    const fileId = message.data as string
    const [blob, metadata] = await Promise.all([
      service.getFile(fileId),
      service.getFileMetadata(fileId)
    ])
    return { success: true, blob, metadata }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to open file"
    }
  }
}

async function handleDriveSaveFile(message: DriveMessage) {
  try {
    const service = getDriveService()
    const data = message.data as {
      name: string
      blob: Blob
      mimeType: string
      fileId?: string
      folderId?: string
    }

    let result
    if (data.fileId) {
      result = await service.updateFile(data.fileId, data.blob, data.mimeType)
    } else {
      result = await service.saveFile(data.name, data.blob, data.mimeType, data.folderId)
    }

    return { success: true, file: result }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to save file"
    }
  }
}

async function handleOpenEditor(
  message: ExtensionMessage,
  sender: browser.Runtime.MessageSender
) {
  const imageUrl = message.payload as string
  const popupUrl = browser.runtime.getURL(`popup/popup.html?url=${encodeURIComponent(imageUrl)}`)

  await browser.tabs.create({
    url: popupUrl,
    active: true
  })

  return { success: true }
}

async function handleOpenPopup() {
  return { success: true }
}
