// Sistema de quests: cuenta progreso (ej. frutas recogidas) y dispara "level-complete".
// Acordado en equipo: este archivo es el "punto de encuentro", no de un solo dueño.
import { EventBus } from "../core/eventBus"

export function initQuestCounter(totalFruits: number) {
  let collected = 0

  EventBus.on("fruit-collected", () => {
    collected++
    EventBus.trigger("hud-update-fruits", { collected, total: totalFruits })
    if (collected >= totalFruits) EventBus.trigger("level-complete")
  })
}
