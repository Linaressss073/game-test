# Juego de Plataformas

Esqueleto inicial del proyecto. Sin lógica implementada todavía — solo la separación de carpetas y el acuerdo de cómo se van a comunicar los módulos.

## Instalación

```
npm install
npm run dev
```

## Estructura

```
src/
  main.ts              Punto de entrada, inicializa KAPLAY
  core/
    eventBus.ts         Documentación de los eventos compartidos (el "contrato")
    gameConfig.ts        Configuración global (tamaño de pantalla, gravedad, etc)
  components/
    movement.ts           Movimiento del jugador (Persona A)
    collectible.ts          Comportamiento de objetos recogibles (Persona B)
    health.ts                 Vida/daño (futuro)
  entities/
    player.ts                  Jugador (Persona A)
    fruit.ts                     Fruta recogible (Persona B)
    exitDoor.ts                    Puerta de salida del nivel
  quests/
    questCounter.ts                  Conteo de progreso, dispara "level-complete"
    collectAllFruits.ts                Quest: recoger todas las frutas
  scenes/
    level1.ts                            Nivel 1
    mainMenu.ts                            Menú principal (futuro)
  assets/
    sprites/  audio/  tilemaps/
```

## Regla de trabajo en equipo

Ningún módulo importa directamente la lógica interna de otro módulo. Se comunican
únicamente a través de eventos (`k.trigger(...)` / `k.on(...)`), definidos en
`core/eventBus.ts`. Así cada quien puede trabajar en su carpeta sin generar
conflictos de merge con el otro.

Antes de programar, acordar en equipo el nombre exacto de cada evento y qué
datos lleva (igual que se acordaría un endpoint entre dos servicios).
