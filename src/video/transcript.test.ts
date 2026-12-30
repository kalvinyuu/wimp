import { describe, expect, it } from "bun:test"
import {
  buildCaptions,
  findFillers,
  groupCues,
  mapSourceTime,
  mergeRanges,
  outputDuration,
  planTimeline,
  retimeCues,
  subtract,
  toSrt,
} from "./transcript"
import type { Segment, Word } from "./types"

const word = (text: string, start: number, end: number): Word => ({ text, start, end })

describe("mergeRanges", () => {
  it("merges overlaps and touching spans", () => {
    expect(
      mergeRanges([
        { start: 4, end: 6 },
        { start: 0, end: 2 },
        { start: 1.5, end: 3 },
      ]),
    ).toEqual([
      { start: 0, end: 3 },
      { start: 4, end: 6 },
    ])
  })

  it("drops empty spans", () => {
    expect(mergeRanges([{ start: 2, end: 2 }])).toEqual([])
  })
})

describe("subtract", () => {
  it("returns the complement", () => {
    expect(subtract(0, 10, [{ start: 3, end: 5 }])).toEqual([
      { start: 0, end: 3 },
      { start: 5, end: 10 },
    ])
  })

  it("clamps spans outside the window", () => {
    expect(subtract(2, 6, [{ start: 0, end: 4 }])).toEqual([{ start: 4, end: 6 }])
  })

  it("drops slivers", () => {
    expect(subtract(0, 4, [{ start: 0, end: 4 }])).toEqual([])
  })
})

describe("planTimeline", () => {
  const sections: Segment[] = [
    { kind: "video", start: 0, end: 4 },
    { kind: "still", png: new Blob(), ext: "png", seconds: 2 },
    { kind: "video", start: 4, end: 8 },
  ]

  it("is identity with no cuts", () => {
    expect(planTimeline(sections)).toEqual(sections)
  })

  it("splits a section and keeps the still in place", () => {
    const plan = planTimeline(sections, [{ start: 1, end: 2 }])
    expect(plan.map((s) => (s.kind === "video" ? [s.start, s.end] : "still"))).toEqual([
      [0, 1],
      [2, 4],
      "still",
      [4, 8],
    ])
  })

  it("keeps a cut that crosses a section boundary inside both", () => {
    const plan = planTimeline(sections, [{ start: 3, end: 5 }])
    expect(plan.map((s) => (s.kind === "video" ? [s.start, s.end] : "still"))).toEqual([
      [0, 3],
      "still",
      [5, 8],
    ])
  })
})

describe("outputDuration / mapSourceTime", () => {
  const plan = planTimeline(
    [
      { kind: "video", start: 0, end: 4 },
      { kind: "still", png: new Blob(), ext: "png", seconds: 2 },
      { kind: "video", start: 4, end: 8 },
    ],
    [{ start: 1, end: 2 }],
  )

  it("counts kept video and stills", () => {
    expect(outputDuration(plan)).toBeCloseTo(9)
  })

  it("maps source times through cuts and stills", () => {
    expect(mapSourceTime(plan, 0)).toBeCloseTo(0)
    expect(mapSourceTime(plan, 1)).toBeCloseTo(1)
    // 1.5s was cut out; clamp to the end of the first kept slice.
    expect(mapSourceTime(plan, 1.5)).toBeCloseTo(1)
    expect(mapSourceTime(plan, 2)).toBeCloseTo(1)
    expect(mapSourceTime(plan, 3)).toBeCloseTo(2)
    // Source 4s comes before the still, so it is at 3s in the output.
    expect(mapSourceTime(plan, 4)).toBeCloseTo(3)
    // Everything after the still shifts by its 2s.
    expect(mapSourceTime(plan, 8)).toBeCloseTo(9)
  })
})

describe("findFillers", () => {
  it("marks the unambiguous ones, punctuation included", () => {
    const words = [word("Um,", 0, 0.3), word("so", 0.3, 0.6), word("uh", 0.6, 0.9)]
    expect(findFillers(words)).toEqual([0, 2])
  })

  it("leaves ambiguous words for the user", () => {
    expect(findFillers([word("like", 0, 0.3), word("actually", 0.3, 0.6)])).toEqual([])
  })
})

describe("groupCues", () => {
  it("breaks a long run into readable lines", () => {
    const words = Array.from({ length: 20 }, (_, i) => word("word", i * 0.4, i * 0.4 + 0.3))
    const cues = groupCues(words)
    expect(cues.length).toBeGreaterThan(1)
    for (const cue of cues) {
      expect(cue.text.length).toBeLessThanOrEqual(42)
      expect(cue.end - cue.start).toBeLessThanOrEqual(6)
    }
  })

  it("breaks after a sentence once the line has weight", () => {
    const cues = groupCues([
      word("This", 0, 0.3),
      word("is", 0.3, 0.5),
      word("a", 0.5, 0.6),
      word("sentence.", 0.6, 1.1),
      word("Next", 1.1, 1.4),
    ])
    expect(cues.map((c) => c.text)).toEqual(["This is a sentence.", "Next"])
  })

  it("breaks across a long pause", () => {
    const cues = groupCues([word("before", 0, 0.4), word("after", 2, 2.4)])
    expect(cues.length).toBe(2)
  })
})

describe("buildCaptions", () => {
  it("retimes cues into output seconds and drops slivers", () => {
    const words = [word("hello", 0, 0.5), word("there", 3, 3.5)]
    const plan = planTimeline([{ kind: "video", start: 0, end: 4 }], [{ start: 1, end: 2 }])
    const cues = buildCaptions(words, plan)
    expect(cues).toHaveLength(2)
    // 3s in the source sits at 2s once the 1s cut is removed.
    expect(cues[1].start).toBeCloseTo(2)
  })
})

describe("retimeCues", () => {
  it("keeps edited text while moving the cue", () => {
    const plan = planTimeline([{ kind: "video", start: 0, end: 4 }], [{ start: 1, end: 2 }])
    const cues = retimeCues([{ text: "edited line", start: 2, end: 3 }], plan)
    expect(cues).toEqual([{ text: "edited line", start: 1, end: 2 }])
  })
})

describe("toSrt", () => {
  it("formats times and numbering", () => {
    const srt = toSrt([{ text: "Hi", start: 1.5, end: 2.25 }])
    expect(srt).toBe("1\n00:00:01,500 --> 00:00:02,250\nHi\n")
  })
})
