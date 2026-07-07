import type { KAPLAYCtx } from "kaplay"
import { loadLevel1 } from "./level1"
import { loadLevel2 } from "./level2"

interface LevelEntry {
  name: string
  load: (k: KAPLAYCtx) => void
  enabled: boolean
}

const levels: LevelEntry[] = [
  { name: "level1", load: loadLevel1, enabled: true },
  { name: "level2", load: loadLevel2, enabled: false },
  //{ name: "level3", load: loadLevel3, enabled: true },
]

export function registerLevels(k: KAPLAYCtx) {
  levels.filter((l) => l.enabled).forEach((l) => l.load(k))
}

export function firstLevel(): string {
  const first = levels.find((l) => l.enabled)
  if (!first) throw new Error("No hay niveles activos en levels.ts")
  return first.name
}
