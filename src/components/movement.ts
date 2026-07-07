import type { KAPLAYCtx, GameObj, BodyComp, PosComp, AreaComp } from "kaplay"

const SPEED = 200
const JUMP_FORCE = 600

type MovablePlayer = GameObj<BodyComp & PosComp & AreaComp>

export function addMovement(k: KAPLAYCtx, player: MovablePlayer) {
  k.onKeyPress("space", () => {
    if (player.isGrounded()) player.jump(JUMP_FORCE)
  })

  k.onUpdate(() => {
    if (k.isKeyDown("left")) player.move(-SPEED, 0)
    if (k.isKeyDown("right")) player.move(SPEED, 0)
  })
}