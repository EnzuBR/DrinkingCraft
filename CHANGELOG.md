# Changelog

All notable changes to **DrinkingCraft** are documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). To publish a release on Modrinth, copy everything inside the latest `## [X.Y]` block below (up to `---`).

---

## [4.1] - 2026-12-02

Minecraft Java Edition 26.3 (Wilderness Bound) — Data Pack format `121.0`.

### Added

- Alternate chat lines for the 13 events that happen most often: dying, surviving 10 minutes, mining diamond, gold, emerald, iron, coal or obsidian, breaking gear, killing a passive mob, using a Totem of Undying, joining for the first time, and getting a late Crafting Table. Each one picks one of 3 to 6 lines at random, so long sessions don't keep repeating the same joke.

### Changed

- Rewrote every title and chat message with more natural drinking-game wording. Titles are now `"Take a sip"`, `"Take a shot"`, `"Finish your drink"`, `"Everyone drinks"`, `"Round of shots"` and `"Pick your victim"`, with `"They take a sip"` / `"They take a shot"` as subtitles.
- `/function bebida:uninstall` also removes the new `variacao` scoreboard that picks the chat lines (31 scoreboards in total).
- Updated `pack.png` to the new high-resolution DrinkingCraft icon across all editions.
- Reordered per-tick checks so dying (`"Finish your drink"`) always runs after mining checks on the same tick and never has its title overwritten by an ore alert.
- Clarified the Silk Touch exception for Obsidian (and Crying Obsidian) in the documentation.

### Fixed

- Fixed an edge case in `bebida:quebrou` where an Elytra breaking past durability `1` could match both durability criteria and trigger the drink alert twice.
- Removed `minecraft:zombie_horse` from `#bebida:passivos`, as Zombie Horses spawn as hostile mounts in Minecraft 26.3 and should not trigger the passive-mob drink penalty.
- Added an explicit minimum enchantment level (`min: 1`) to the Silk Touch predicate (`bebida:silk_touch`) to match Minecraft 26.3's canonical predicate format.

---

## [4.0] - 2026-11-20

Minecraft Java Edition 26.3 (Wilderness Bound) — Data Pack format `121.0`.

### Changed

- Updated `pack.mcmeta`, advancements, and predicates for Minecraft Java Edition 26.3.
- Replaced the 83 broken-item scoreboards with a single revocable `item_durability_changed` advancement (`bebida:quebrou`). Any breakable tool, weapon, armor piece, or Elytra now triggers the drink event automatically, including items added in future updates.

### Performance

- Cut per-tick player selector scans from 198 down to 16 and reduced total scoreboards from 113 to 30, making the pack significantly lighter on multiplayer servers.

### Fixed

- Group sounds now play at each player's own position, so players far away from whoever triggered the event still hear them.
- Events without a subtitle now clear the previous one, preventing old text like `"Except you"` from lingering on the next alert.
- Dying now resets the 10-minute survival timer so dying right before 10 minutes cannot trigger both events.
- Players already online when installing the pack or running `/reload` no longer receive the first-join shot mid-session.
- Updated `/function bebida:uninstall` to match all 30 scoreboards, 18 advancements, and session tags.

### Updating

- If you are upgrading an existing world from `3.0` and want to remove the discontinued broken-item scoreboards, run `/function bebida:uninstall` before swapping the pack (note: this also resets world-first milestones).

---

## [3.0] - 2026-07-09

Minecraft Java Edition 26.2 (Chaos Cubed) — Data Pack format `107.1`.

### Added

- Discovering the Trial Chambers makes everyone drink (world-first milestone).
- Killing the Warden for the first time makes everyone take a shot, except the player who killed it.
- Getting the server's first Elytra lets you choose someone to take a shot.
- Using a Totem of Undying makes you drink every time.

### Changed

- Mining Gold now also counts `nether_gold_ore`.
- Killing a passive mob (`#bebida:passivos`) now also counts Camels, Sniffers, Armadillos, Happy Ghasts, Copper Golems, Nautiluses, and Sulfur Cubes.
- Equipment breaking now also covers Spears, Copper tools and armor, the Mace, the Brush, the Turtle Shell, and the Elytra.
- Trading with a Villager now makes everyone drink only once per world, on the server's first trade.
- Increased on-screen title duration to 3 seconds so everyone has time to read and drink.

### Performance

- Migrated passive mob detection from ~35 per-tick scoreboards to an instant event-driven advancement (`bebida:passivos`).

### Fixed

- Replaced `@p` selectors with `@s` so titles and chat messages always name the right player in multiplayer (including the `"Drink it all"` death alert).
- Finding the Mushroom Fields biome no longer accidentally locks the Full Diamond armor milestone.
- The first player to get a Crafting Table can no longer trigger both Crafting Table penalties at once.
- Breaking an Elytra is now properly detected at durability `1`.
- Killing a Mooshroom no longer rolls the drink chance twice.
- Fixed `/function bebida:uninstall` to remove every created objective and advancement.

---

## [2.2] - 2025-02-07

Minecraft Java Edition 1.21 – 1.21.4 — Data Pack format `48`.

### Changed

- Rewrote several in-game chat and title messages for clearer wording.

---

## [2.1] - 2024-10-10

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Changed

- Adjusted trigger chances for mining Iron (`4%`) and Coal (`3%`).

---

## [2.0] - 2024-10-10

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Added

- Mining Emerald (`7.5%` chance) lets you choose someone to drink.
- Mining Gold (`7.5%` chance) lets you choose someone to drink.
- Every other player's first Crafting Table now has a `33%` chance to make them drink.

### Changed

- Rebalanced existing events to make multiplayer games more competitive (thanks to Killer_Demon).

---

## [1.0] - 2024-10-08

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Added

- Initial English release of DrinkingCraft, featuring mining odds, world-first milestones, continuous death and 10-minute survival triggers, custom sound alerts, and `/function bebida:uninstall`.
