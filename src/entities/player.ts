// Entidad: jugador. Compone los components de src/components/.
// Dueño: Persona A
import type { KAPLAYCtx } from "kaplay"
import { addMovement } from "../components/movement"

export function loadPlayerSprites(k: KAPLAYCtx) {
  k.loadSprite("player_idle", "/sprites/player_idle.png", { sliceX: 4, sliceY: 1, anims: { idle: { from: 0, to: 3, loop: true, speed: 8 } } })
  k.loadSprite("player_walk", "/sprites/player_walk.png", { sliceX: 6, sliceY: 1, anims: { walk: { from: 0, to: 5, loop: true, speed: 10 } } })
  k.loadSprite("player_jump", "/sprites/player_jump.png", { sliceX: 8, sliceY: 1, anims: { jump: { from: 0, to: 7, loop: false, speed: 10 } } })
}

export function spawnPlayer(k: KAPLAYCtx, x: number, y: number) {
  const player = k.add([
    k.sprite("player_idle", { anim: "idle" }),
    k.pos(x, y),
    k.area({ scale: 0.6 }),
    k.body(),
    "player",
  ])

  addMovement(k, player)

  return player
}
