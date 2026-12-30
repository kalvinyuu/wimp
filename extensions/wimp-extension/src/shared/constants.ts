export const EXTENSION_NAME = "wimp Image Editor"

export const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/drive.file",
  "https://www.googleapis.com/auth/drive.metadata.readonly"
]

export const CANVAS_OPERATIONS = {
  MAX_HISTORY_SIZE: 20,
  DEFAULT_EXPORT_QUALITY: 0.92,
  SUPPORTED_FORMATS: ["image/png", "image/jpeg", "image/webp"] as const,
  MAX_IMAGE_SIZE: 50 * 1024 * 1024 // 50MB
} as const

export const CONTENT_SCRIPT = {
  INJECT_BUTTON_DELAY: 500,
  OBSERVER_OPTIONS: {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"]
  },
  MIN_IMAGE_WIDTH: 50,
  MIN_IMAGE_HEIGHT: 50
} as const

export const MESSAGE_TYPES = {
  // Canvas
  CANVAS_OPERATION: "CANVAS_OPERATION",
  CANVAS_RESULT: "CANVAS_RESULT",
  
  // Drive
  DRIVE_AUTHORIZE: "DRIVE_AUTHORIZE",
  DRIVE_LIST_FILES: "DRIVE_LIST_FILES",
  DRIVE_OPEN_FILE: "DRIVE_OPEN_FILE",
  DRIVE_SAVE_FILE: "DRIVE_SAVE_FILE",
  DRIVE_RESULT: "DRIVE_RESULT",
  
  // Tab/Window
  OPEN_EDITOR: "OPEN_EDITOR",
  OPEN_POPUP: "OPEN_POPUP",
  
  // Content script
  INJECT_BUTTON: "INJECT_BUTTON",
  IMAGE_CLICKED: "IMAGE_CLICKED"
} as const

export const STORAGE_KEYS = {
  GOOGLE_TOKEN: "google_access_token",
  GOOGLE_TOKEN_EXPIRY: "google_token_expiry",
  LAST_FOLDER: "last_drive_folder"
} as const
