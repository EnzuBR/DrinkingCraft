# Changelog

Todos los cambios relevantes de **DrinkingCraft** se documentan en este archivo.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Para publicar en Modrinth, copia todo el bloque de la versión `## [X.Y]` más reciente de abajo (hasta el `---`).

---

## [4.1] - 2026-12-02

Minecraft Java Edition 26.3 (Wilderness Bound) — Data Pack format `121.0`.

### Cambiado

- Actualizado `pack.png` al nuevo icono en alta resolución de DrinkingCraft en todas las ediciones.
- Ajustado el orden de prioridad por tick para que morir (`"Termínate tu bebida"`) se ejecute siempre después de las comprobaciones de minería en el mismo tick y su título nunca sea sobrescrito por alertas de minerales.

### Corregido

- Corregido un caso límite en `bebida:quebrou` donde una Elytra que bajaba de durabilidad `1` podía coincidir con ambos criterios de durabilidad y activar la alerta de beber dos veces.
- Eliminado `minecraft:zombie_horse` de la etiqueta `#bebida:passivos`, ya que los caballos zombi aparecen como monturas hostiles en Minecraft 26.3 y no deben activar la penalización de mob pasivo.
- Añadido nivel mínimo explícito (`min: 1`) al predicado de Toque de seda (`bebida:silk_touch`) según el formato canónico de predicados de Minecraft 26.3.

---

## [4.0] - 2026-11-20

Minecraft Java Edition 26.3 (Wilderness Bound) — Data Pack format `121.0`.

### Añadido

- Lanzamiento oficial en español de **DrinkingCraft** para Minecraft Java Edition 26.3 (`Wilderness Bound`).
- Incluye los 27 eventos del juego: probabilidades al picar minerales (con protección de Toque de seda excepto en obsidiana) y matar mobs pasivos, 14 hitos únicos por mundo, penalización al morir, supervivencia cada 10 minutos, uso de Tótem de la inmortalidad, rotura automática de cualquier herramienta/armadura/Elytra (`item_durability_changed`) y mesa de crafteo.
- Alertas audiovisuales sincronizadas en multijugador (títulos, subtítulos limpios, mensajes en el chat y sonidos posicionados en cada jugador) y desinstalación completa mediante `/function bebida:uninstall`.
