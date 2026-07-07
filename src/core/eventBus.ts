// Bus de eventos global. Reemplaza k.trigger/k.on que en KAPLAY requieren tags de objetos.
// Usar EventBus.clear() al inicio de cada escena para evitar listeners acumulados.
//
// Eventos acordados:
//   "fruit-collected"      →  una fruta fue recogida
//   "hud-update-fruits"    →  { collected: number, total: number }
//   "hud-update-lives"     →  { lives: number }
//   "player-hurt"          →  el jugador perdió una vida
//   "level-complete"       →  todas las frutas recogidas

type Handler = (...args: any[]) => void

const listeners = new Map<string, Handler[]>()

export const EventBus = {
  on(event: string, handler: Handler) {
    if (!listeners.has(event)) listeners.set(event, [])
    listeners.get(event)!.push(handler)
  },

  trigger(event: string, ...args: any[]) {
    listeners.get(event)?.forEach((h) => h(...args))
  },

  clear() {
    listeners.clear()
  },
}