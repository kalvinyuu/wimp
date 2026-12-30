/** Prompt builders for the Gemini calls. Kept tiny and swappable. */

export function describePrompt(): string {
  return (
    "Describe this image for use as alt text and a caption. " +
    "Reply with 1-2 concise sentences, no preamble, no markdown."
  )
}

export function editPrompt(userPrompt: string): string {
  return (
    "Edit the provided image according to this instruction. " +
    "Return the edited image. Instruction: " +
    userPrompt
  )
}
