/**
 * Renders an HTML string (XHTML) into an offscreen canvas via an SVG
 * `foreignObject`. Used to bake rich text onto the print/export canvas.
 *
 * Notes:
 * - `html` must be well-formed XHTML (self-closing tags, encoded `&`).
 * - Fonts referenced by the HTML must be available in the SVG image context.
 *   We embed a `@font-face` block when `fontUrls` is provided (as data URIs or
 *   preloaded via `document.fonts`). Without embedding, only system fonts are
 *   guaranteed to render.
 */
export const renderHtmlToCanvas = async (
  html: string,
  width: number,
  height: number,
  options?: { fontFaceCss?: string },
): Promise<HTMLCanvasElement> => {
  const fontCss = options?.fontFaceCss ? `<style>${options.fontFaceCss}</style>` : ""
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
    fontCss +
    `<foreignObject width="100%" height="100%">` +
    `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;overflow:hidden;">` +
    html +
    `</div></foreignObject></svg>`

  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)
  const img = new Image()

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = () => reject(new Error("Failed to render HTML to image"))
    img.src = url
  })

  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")
  if (ctx) ctx.drawImage(img, 0, 0)

  return canvas
}
