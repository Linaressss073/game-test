// Entidad: fruta recogible.
// Dueño: Persona B
import type { KAPLAYCtx } from "kaplay"
import { collectible } from "../components/collectible"

// Reemplazar k.rect() por k.sprite("strawberry") cuando haya assets
export function spawnFruit(k: KAPLAYCtx, x: number, y: number, tileW: number, tileH: number) {
  const size = Math.min(tileW, tileH) * 0.55

  return k.add([
    k.rect(size, size),
    k.color(255, 60, 100),
    k.pos(x + (tileW - size) / 2, y + (tileH - size) / 2),
    k.area(),
    collectible("fruit-collected"),
    "fruit",
  ])
}
