// Catálogo das mensagens do chat desta branch (main).
// {p} = nome do jogador que ativou o evento. Eventos com mais de uma versão sorteiam uma a cada disparo.

export const TITLES = {
  "drink": "Take a sip",
  "shot": "Take a shot",
  "all": "Finish your drink",
  "everyone": "Everyone drinks",
  "everyoneShot": "Round of shots",
  "pick": "Pick your victim",
  "subDrink": "They take a sip",
  "subShot": "They take a shot"
};

export const CHAT_VARIANTS = {
  "carvao_actions": [
    "{p} got lucky with coal (yes, coal) and gets to pick who drinks!",
    "{p} didn't need diamonds, coal did the job. They pick who drinks!",
    "{p} squeezed some luck out of coal. They pick who drinks!",
    "{p} mined coal. Not glamorous, but it pays off: they pick who drinks!"
  ],
  "cogu_actions": [
    "{p} found the Mushroom Fields. Super useful, right? Everyone drinks except {p}!"
  ],
  "crafting_actions": [
    "{p} already has a Crafting Table? Think this is a speedrun? Take a shot and relax!"
  ],
  "crafting_actions2": [
    "{p} is only now getting a Crafting Table. Take a sip to make up for it!",
    "{p} finally got a Crafting Table. Better late than never, take a sip!",
    "{p} showed up late to the Crafting Table era. Take a sip to catch up!"
  ],
  "debris_actions": [
    "{p} dug up the first Ancient Debris and gets to pick who takes a shot!"
  ],
  "diamante_actions": [
    "{p} found diamonds! Everyone drinks except {p}!",
    "{p} found diamonds and isn't sharing. Everyone drinks except {p}!",
    "{p} just got rich. Everyone drinks except {p}!",
    "{p} hit a diamond vein. Everyone raise a glass, except {p}!",
    "{p} mined diamonds. The rest of you, drink!"
  ],
  "elytra_actions": [
    "{p} grabbed the first Elytra and gets to pick who takes a shot!"
  ],
  "end_actions": [
    "We made it to the End! Round of shots for everyone!"
  ],
  "ender_dragon_actions": [
    "{p} killed the Ender Dragon! Victory shots for everyone!"
  ],
  "esmeralda_actions": [
    "{p} found a shiny emerald and gets to pick who drinks!",
    "{p} found an emerald and the villagers are already staring. They pick who drinks!",
    "{p} found emerald ore, the rarest in the Overworld. They pick who drinks!"
  ],
  "ferro_actions": [
    "{p} mined some lucky iron and gets to pick who drinks!",
    "{p} mined the winning iron ore. They pick who drinks!",
    "{p} mined iron and earned the right to pick who drinks!",
    "{p} mined iron and RNG was on their side. They pick who drinks!"
  ],
  "first_join_actions": [
    "{p} just joined for the first time. Welcome shot!",
    "{p} has arrived on the server. Take a shot to warm up!",
    "{p} spawned in for the first time. House rule #1: take a shot!"
  ],
  "fortaleza_actions": [
    "{p} found the first Nether Fortress. Everyone drinks!"
  ],
  "full_dima_actions": [
    "{p} got the first full set of diamond armor. Everyone drinks except {p}!"
  ],
  "full_netherite_actions": [
    "{p} got the first full set of netherite armor. Round of shots for everyone except {p}!"
  ],
  "morte_actions": [
    "{p} died. Finish your drink!",
    "{p} bit the dust. Finish your drink!",
    "{p}, rest in peace. Finish your drink!",
    "{p} died. No tears, just finish your drink!",
    "{p} is now just a death message in the chat. Finish your drink!",
    "{p} died. Skill issue. Finish your drink!"
  ],
  "nether_actions": [
    "{p} discovered the Nether. Everyone drinks!"
  ],
  "obsidian_actions": [
    "{p} got unlucky mining obsidian. Take a sip!",
    "{p} mined obsidian and it cost them. Take a sip!",
    "{p} took so long mining obsidian they got thirsty. Take a sip!"
  ],
  "ouro_actions": [
    "{p} struck gold and gets to pick who drinks!",
    "{p} hit the jackpot with gold. They pick who drinks!",
    "{p} mined gold and the Piglins approve. They pick who drinks!",
    "{p} is feeling fancy with all that gold. They pick who drinks!"
  ],
  "passivos_actions": [
    "{p} killed a harmless mob. Drink, you monster!",
    "{p} killed a defenseless critter. Take a sip and think about what you did!",
    "{p} killed a mob that did nothing wrong. So cruel. Take a sip!",
    "{p} became the terror of passive mobs. Take a sip!"
  ],
  "quebrou_actions": [
    "{p} broke their gear. Press F and take a sip!",
    "{p} used that item until it fell apart. Take a sip in its memory!",
    "{p} broke an item. Forgot about Mending? Take a sip!",
    "{p} said goodbye to an item. A moment of silence, then a sip!"
  ],
  "return_actions": [
    "{p} killed a Ghast with its own fireball and gets to pick who takes a shot!"
  ],
  "sem_morrer_actions": [
    "{p} survived 10 minutes without dying. Getting too comfortable? Take a sip!",
    "{p} hasn't died in 10 minutes. Suspicious. Take a sip!",
    "{p} survived another 10 minutes. Take a sip to celebrate!",
    "{p} is playing it too safe. 10 minutes alive, take a sip!",
    "{p} has been alive for 10 minutes and their glass is still full? Take a sip!"
  ],
  "stronghold_actions": [
    "{p} found the Stronghold. The End is near, everyone drinks!"
  ],
  "totem_actions": [
    "{p} cheated death with a Totem of Undying. Drink to that!",
    "{p} came back from the dead with a Totem. Take a sip!",
    "{p} almost died, but the Totem saved them. Take a sip!"
  ],
  "trade_actions": [
    "{p} made the first villager trade. Everyone drinks to capitalism!"
  ],
  "trial_actions": [
    "{p} found the Trial Chambers. Everyone drinks before the fight!"
  ],
  "warden_actions": [
    "{p} took down the Warden like a legend. Round of shots for everyone except {p}!"
  ]
};

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Regex que aceita qualquer versão do chat de `event` (ex.: 'morte_actions').
 * Sem `player`, aceita qualquer nome de jogador.
 */
export function chatRe(event, player) {
  const variants = CHAT_VARIANTS[event];
  if (!variants) throw new Error(`Unknown chat event: ${event}`);
  const who = player ? escapeRe(player) : '[A-Za-z0-9_]{1,16}';
  return new RegExp(`(?:${variants.map((v) => v.split('{p}').map(escapeRe).join(who)).join('|')})`);
}

/** Quantidade de versões de cada evento. */
export const CHAT_VARIANT_COUNTS = {
  "carvao_actions": 4,
  "cogu_actions": 1,
  "crafting_actions": 1,
  "crafting_actions2": 3,
  "debris_actions": 1,
  "diamante_actions": 5,
  "elytra_actions": 1,
  "end_actions": 1,
  "ender_dragon_actions": 1,
  "esmeralda_actions": 3,
  "ferro_actions": 4,
  "first_join_actions": 3,
  "fortaleza_actions": 1,
  "full_dima_actions": 1,
  "full_netherite_actions": 1,
  "morte_actions": 6,
  "nether_actions": 1,
  "obsidian_actions": 3,
  "ouro_actions": 4,
  "passivos_actions": 4,
  "quebrou_actions": 4,
  "return_actions": 1,
  "sem_morrer_actions": 5,
  "stronghold_actions": 1,
  "totem_actions": 3,
  "trade_actions": 1,
  "trial_actions": 1,
  "warden_actions": 1
};
