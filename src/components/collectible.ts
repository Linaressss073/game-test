// Componente: comportamiento genérico de objetos recogibles (frutas, monedas, etc).
// Dueño: Persona B
import { EventBus } from "../core/eventBus"

export function collectible(eventName: string) {
  return {
    id: "collectible",
    require: ["area"],
    add(this: any) {
      this.onCollide("player", () => {
        EventBus.trigger(eventName)
        this.destroy()
      })
    },
  }
}
