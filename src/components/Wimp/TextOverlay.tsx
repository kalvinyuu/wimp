import type { CSSProperties, FunctionComponent } from "preact"
import { textObjects, selectedTextId, getTextRenderer } from "../../store/canvasStore"

/**
 * Renders text boxes as HTML overlays on the canvas (inside the transformed
 * overlay element, so CSS px == canvas px). Uses the host-registered text
 * renderer (e.g. TipTap HTML) when available, falling back to plain `text`.
 */
export const TextOverlay: FunctionComponent = () => {
  const renderer = getTextRenderer()

  return (
    <>
      {textObjects.value.map((obj) => {
        const html = obj.html ?? renderer?.(obj) ?? null
        const isSelected = obj.id === selectedTextId.value

        const style: CSSProperties = {
          left: obj.x,
          top: obj.y,
          // Document (canvas) pixels — the overlay lives inside the transformed
          // container, so this matches both the canvas and the print bake.
          fontSize: obj.fontSize,
          fontFamily: obj.fontFamily,
          color: obj.color,
          whiteSpace: "nowrap",
          userSelect: "none",
        }

        if (obj.rotation) {
          style.transform = `rotate(${obj.rotation}deg)`
          style.transformOrigin = "0 0"
        }
        if (obj.width) style.maxWidth = obj.width
        if (obj.textAlign) style.textAlign = obj.textAlign
        if (obj.lineHeight) style.lineHeight = obj.lineHeight

        return (
          <div
            key={obj.id}
            className={`absolute border ${
              isSelected
                ? "border-[var(--wimp-accent)] bg-[rgba(226,160,63,0.12)]"
                : "border-transparent"
            } pointer-events-none rounded-[2px]`}
            style={style}
          >
            {html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <span>{obj.text}</span>}
          </div>
        )
      })}
    </>
  )
}
