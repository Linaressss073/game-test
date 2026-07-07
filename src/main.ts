// Punto de entrada. Aquí se inicializa KAPLAY y se carga la primera escena.
import kaplay from "kaplay"
import { registerLevels, firstLevel } from "./scenes/levels"

const k = kaplay({
  width: 1080,
  height: 480,
  stretch: true,
  letterbox: true,
  background: [35, 30, 60],
})

k.setGravity(1600)

registerLevels(k)
k.go(firstLevel())
