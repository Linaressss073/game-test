import type { KAPLAYCtx } from "kaplay"
import { EventBus } from "../core/eventBus"

const MAX_LIVES = 3
const TEXT_SIZE = 28

export function initHUD(k: KAPLAYCtx, totalFruits: number) {
  const livesLabel = k.add([
    k.text(`Vidas: ${MAX_LIVES}`, { size: TEXT_SIZE }),
    k.pos(20, 20),
    k.fixed(),
    k.z(100),
  ])

  const fruitsLabel = k.add([
    k.text(`Frutas: 0/${totalFruits}`, { size: TEXT_SIZE }),
    k.pos(20, 60),
    k.fixed(),
    k.z(100),
  ])

  EventBus.on("hud-update-fruits", (data: { collected: number; total: number }) => {
    fruitsLabel.text = `Frutas: ${data.collected}/${data.total}`
  })

  EventBus.on("hud-update-lives", (data: { lives: number }) => {
    livesLabel.text = `Vidas: ${data.lives}`
  })
}
