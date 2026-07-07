import type { KAPLAYCtx } from "kaplay"
import { loadLevel1 } from "./level1"

interface LevelEntry {
  name: string
  load: (k: KAPLAYCtx) => void
  enabled: boolean
}

const levels: LevelEntry[] = [
  { name: "level1", load: loadLevel1, enabled: true },
  // { name: "level2", load: loadLevel2, enabled: false },
]

export function registerLevels(k: KAPLAYCtx) {
  levels.filter((l) => l.enabled).forEach((l) => l.load(k))
}

export function firstLevel(): string {
  const first = levels.find((l) => l.enabled)
  if (!first) throw new Error("No hay niveles activos en levels.ts")
  return first.name
}
