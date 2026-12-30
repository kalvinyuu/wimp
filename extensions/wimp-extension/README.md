# wimp Image Editor - Browser Extension

Cross-browser extension for Chrome and Firefox that provides powerful image editing capabilities directly in your browser.

## Features

- **Full Image Editor**: Crop, rotate, flip, apply filters, draw, and more
- **Google Drive Integration**: Open images from Drive, save edited images back to Drive
- **Page Injection**: Click "Edit" button on any image on any webpage
- **Popup Editor**: Quick access via extension popup
- **Cross-Browser**: Works on Chrome, Firefox (Safari coming soon)

## Installation

### Chrome
1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `dist` folder

### Firefox
1. Open `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select any file in the `dist` folder

## Development

```bash
# Install dependencies
bun install

# Build
bun run build

# Output in dist/
```

## Configuration

Edit `.env` to add your Google OAuth Client ID:

```
GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
```

### Setting up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google Drive API
4. Go to Credentials → Create OAuth client ID
5. Configure authorized origins:
   - `chrome-extension://YOUR_EXTENSION_ID` (after loading)
   - `moz-extension://*` (Firefox)

## Usage

### Popup Editor
Click the extension icon to open the editor in a popup. Open images from your computer or Google Drive.

### Page Injection
Hover over any image on a webpage and click the "Edit" button that appears to open it in the editor.

## Architecture

- **Background Service Worker**: Handles messaging, Google Drive auth
- **Offscreen Document**: Canvas operations (Chrome)
- **Popup**: React-based editor UI
- **Content Script**: Image detection and edit button injection

## License

MIT
