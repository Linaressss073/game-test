// Escena: nivel 1. Arma el mapa/plataformas y coloca las entidades.
import type { KAPLAYCtx } from "kaplay"
import { spawnPlayer, loadPlayerSprites } from "../entities/player"
import { spawnFruit } from "../entities/fruit"
import { initQuestCounter } from "../quests/questCounter"
import { initHUD } from "../ui/hud"
import { EventBus } from "../core/eventBus"

const LEVEL_MAP = [
  "                    ",
  "                    ",
  "        f f f       ",
  "       =======      ",
  "      =     f =     ",
  "   ===              ",
  " =    f    ====    =",
  "====================",
]

const COLS = LEVEL_MAP[0].length
const ROWS = LEVEL_MAP.length
const MAX_LIVES = 3

export function loadLevel1(k: KAPLAYCtx) {
  loadPlayerSprites(k)

  k.scene("level1", () => {
    EventBus.clear()

    const tileW = k.width() / COLS
    const tileH = k.height() / ROWS
    let lives = MAX_LIVES
    let totalFruits = 0

    LEVEL_MAP.forEach((row, rowIndex) => {
      row.split("").forEach((char, colIndex) => {
        const x = colIndex * tileW
        const y = rowIndex * tileH

        if (char === "=") {
          k.add([
            k.rect(tileW, tileH),
            k.color(100, 200, 100),
            k.pos(x, y),
            k.area(),
            k.body({ isStatic: true }),
          ])
        }

        if (char === "f") {
          spawnFruit(k, x, y, tileW, tileH)
          totalFruits++
        }
      })
    })

    // Bordes invisibles: izquierda, derecha, techo
    k.add([k.rect(2, k.height()), k.pos(-2, 0), k.area(), k.body({ isStatic: true }), k.opacity(0)])
    k.add([k.rect(2, k.height()), k.pos(k.width(), 0), k.area(), k.body({ isStatic: true }), k.opacity(0)])
    k.add([k.rect(k.width(), 2), k.pos(0, -2), k.area(), k.body({ isStatic: true }), k.opacity(0)])

    const spawnX = 2 * tileW
    const spawnY = 5 * tileH
    const player = spawnPlayer(k, spawnX, spawnY)

    initQuestCounter(totalFruits)
    initHUD(k, totalFruits)

    // Zona de muerte: caída del mapa
    k.onUpdate(() => {
      if (player.pos.y > k.height() + tileH) {
        lives--
        EventBus.trigger("hud-update-lives", { lives })
        if (lives <= 0) {
          k.add([
            k.text("GAME OVER", { size: 64 }),
            k.anchor("center"),
            k.pos(k.width() / 2, k.height() / 2),
            k.fixed(),
            k.z(200),
            k.color(255, 60, 60),
          ])
          k.wait(2, () => k.go("level1"))
        } else {
          player.pos = k.vec2(spawnX, spawnY)
        }
      }
    })

    EventBus.on("level-complete", () => {
      k.add([
        k.text("NIVEL COMPLETO!", { size: 48 }),
        k.anchor("center"),
        k.pos(k.width() / 2, k.height() / 2),
        k.fixed(),
        k.z(200),
        k.color(255, 220, 0),
      ])
      k.wait(2, () => k.go("level1"))
    })
  })
}
