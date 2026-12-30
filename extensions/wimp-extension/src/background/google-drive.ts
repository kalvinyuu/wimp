declare const browser: typeof chrome.runtime & typeof chrome;

import { GOOGLE_SCOPES, STORAGE_KEYS } from "../shared/constants"
import type { DriveFile, DriveFolder } from "../shared/types"

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"
const DRIVE_API_BASE = "https://www.googleapis.com/drive/v3"

interface TokenResponse {
  access_token: string
  expires_in: number
  token_type: string
}

export class GoogleDriveService {
  private clientId: string
  
  constructor(clientId: string) {
    this.clientId = clientId
  }
  
  async authorize(): Promise<string> {
    const token = await this.getToken()
    return token
  }
  
  private async getToken(): Promise<string> {
    const stored = await browser.storage.session.get([
      STORAGE_KEYS.GOOGLE_TOKEN,
      STORAGE_KEYS.GOOGLE_TOKEN_EXPIRY
    ])
    
    const token = stored[STORAGE_KEYS.GOOGLE_TOKEN] as string | undefined
    const expiry = stored[STORAGE_KEYS.GOOGLE_TOKEN_EXPIRY] as number | undefined
    
    if (token && expiry && Date.now() < expiry) {
      return token
    }
    
    return this.requestNewToken()
  }
  
  private async requestNewToken(): Promise<string> {
    try {
      const response = await new Promise<string>((resolve, reject) => {
        (browser as any).identity.getAuthToken(
          { interactive: true, scopes: GOOGLE_SCOPES },
          (token: string) => {
            if ((browser as any).runtime.lastError) {
              reject((browser as any).runtime.lastError)
            } else {
              resolve(token)
            }
          }
        )
      })
      
      await browser.storage.session.set({
        [STORAGE_KEYS.GOOGLE_TOKEN]: response
      })
      
      return response
    } catch (error) {
      console.error("Identity API failed, using fallback:", error)
    }
    
    return this.firefoxAuth()
  }
  
  private async firefoxAuth(): Promise<string> {
    const redirectUri = browser.identity.getRedirectURL()
    
    const params = new URLSearchParams({
      client_id: this.clientId,
      redirect_uri: redirectUri,
      response_type: "token",
      scope: GOOGLE_SCOPES.join(" "),
      include_granted_scopes: "true"
    })
    
    const authUrl = `${GOOGLE_AUTH_URL}?${params.toString()}`
    
    const responseUrl = await browser.identity.launchWebAuthFlow({
      url: authUrl,
      interactive: true
    })
    
    const url = new URL(responseUrl)
    const accessToken = url.hash.match(/access_token=([^&]+)/)?.[1]
    
    if (!accessToken) {
      throw new Error("Failed to obtain access token")
    }
    
    const expiresIn = parseInt(url.searchParams.get("expires_in") || "3600", 10)
    
    await browser.storage.session.set({
      [STORAGE_KEYS.GOOGLE_TOKEN]: accessToken,
      [STORAGE_KEYS.GOOGLE_TOKEN_EXPIRY]: Date.now() + expiresIn * 1000
    })
    
    return accessToken
  }
  
  async listFiles(folderId?: string): Promise<DriveFile[]> {
    const token = await this.getToken()
    
    let query = "mimeType contains 'image/' and trashed = false"
    if (folderId) {
      query = `'${folderId}' in parents and ${query}`
    }
    
    const params = new URLSearchParams({
      q: query,
      fields: "files(id,name,mimeType,modifiedTime,thumbnailLink)",
      pageSize: "50",
      orderBy: "modifiedTime desc"
    })
    
    const response = await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    if (!response.ok) {
      throw new Error(`Failed to list files: ${response.statusText}`)
    }
    
    const data = await response.json()
    return data.files as DriveFile[]
  }
  
  async listFolders(): Promise<DriveFolder[]> {
    const token = await this.getToken()
    
    const params = new URLSearchParams({
      q: "mimeType = 'application/vnd.google-apps.folder' and trashed = false",
      fields: "files(id,name)",
      pageSize: "50",
      orderBy: "name"
    })
    
    const response = await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    if (!response.ok) {
      throw new Error(`Failed to list folders: ${response.statusText}`)
    }
    
    const data = await response.json()
    return data.files as DriveFolder[]
  }
  
  async getFile(fileId: string): Promise<Blob> {
    const token = await this.getToken()
    
    const response = await fetch(
      `${DRIVE_API_BASE}/files/${fileId}?alt=media`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    
    if (!response.ok) {
      throw new Error(`Failed to get file: ${response.statusText}`)
    }
    
    return response.blob()
  }
  
  async getFileMetadata(fileId: string): Promise<DriveFile> {
    const token = await this.getToken()
    
    const params = new URLSearchParams({
      fields: "id,name,mimeType,modifiedTime"
    })
    
    const response = await fetch(
      `${DRIVE_API_BASE}/files/${fileId}?${params.toString()}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    
    if (!response.ok) {
      throw new Error(`Failed to get file metadata: ${response.statusText}`)
    }
    
    return response.json() as Promise<DriveFile>
  }
  
  async saveFile(
    name: string,
    content: Blob,
    mimeType: string,
    folderId?: string
  ): Promise<DriveFile> {
    const token = await this.getToken()
    
    const metadata: Record<string, unknown> = {
      name,
      mimeType
    }
    
    if (folderId) {
      metadata.parents = [folderId]
    }
    
    const formData = new FormData()
    formData.append(
      "metadata",
      new Blob([JSON.stringify(metadata)], { type: "application/json" })
    )
    formData.append("file", content)
    
    const response = await fetch(
      "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      }
    )
    
    if (!response.ok) {
      throw new Error(`Failed to save file: ${response.statusText}`)
    }
    
    return response.json() as Promise<DriveFile>
  }
  
  async updateFile(
    fileId: string,
    content: Blob,
    mimeType: string
  ): Promise<DriveFile> {
    const token = await this.getToken()
    
    const response = await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": mimeType
        },
        body: content
      }
    )
    
    if (!response.ok) {
      throw new Error(`Failed to update file: ${response.statusText}`)
    }
    
    return response.json() as Promise<DriveFile>
  }
  
  async createFolder(name: string, parentId?: string): Promise<DriveFolder> {
    const token = await this.getToken()
    
    const metadata: Record<string, unknown> = {
      name,
      mimeType: "application/vnd.google-apps.folder"
    }
    
    if (parentId) {
      metadata.parents = [parentId]
    }
    
    const response = await fetch(DRIVE_API_BASE + "/files", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(metadata)
    })
    
    if (!response.ok) {
      throw new Error(`Failed to create folder: ${response.statusText}`)
    }
    
    return response.json() as Promise<DriveFolder>
  }
}
