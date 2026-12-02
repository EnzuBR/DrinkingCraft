// Catálogo das mensagens do chat desta branch (ES).
// {p} = nome do jogador que ativou o evento. Eventos com mais de uma versão sorteiam uma a cada disparo.

export const TITLES = {
  "drink": "Toma un trago",
  "shot": "Toma un shot",
  "all": "Hasta el fondo",
  "everyone": "Todos beben",
  "everyoneShot": "Ronda de shots",
  "pick": "Elige a tu víctima",
  "subDrink": "Que tome un trago",
  "subShot": "Que tome un shot"
};

export const CHAT_VARIANTS = {
  "carvao_actions": [
    "{p} tuvo suerte hasta con el carbón. ¡Le toca elegir quién bebe!",
    "{p} no necesitó diamantes, con carbón le bastó. ¡Que elija quién bebe!",
    "{p} le sacó suerte al carbón. ¡Que elija quién bebe!",
    "{p} minó carbón. No suena a mucho, pero funcionó: ¡le toca elegir quién bebe!"
  ],
  "cogu_actions": [
    "{p} encontró el bioma de champiñones. Súper útil, ¿no? ¡Todos beben menos {p}!"
  ],
  "crafting_actions": [
    "{p} ya consiguió una mesa de crafteo. ¿Se cree que esto es un speedrun? ¡Toma un shot y relájate!"
  ],
  "crafting_actions2": [
    "{p} tardó bastante en conseguir una mesa de crafteo. ¡Le toca beber para compensar!",
    "{p} por fin consiguió una mesa de crafteo. Más vale tarde que nunca: ¡toma un trago!",
    "{p} llegó tarde a la era de la mesa de crafteo. ¡Un trago para ponerse al día!"
  ],
  "debris_actions": [
    "{p} desenterró el primer Ancient Debris. ¡Le toca elegir quién toma un shot!"
  ],
  "diamante_actions": [
    "{p} encontró diamantes. ¡Todos beben menos {p}!",
    "{p} encontró diamantes y no piensa compartir. ¡Todos beben menos {p}!",
    "{p} ya puede presumir de diamantes. ¡Todos beben menos {p}!",
    "{p} dio con una veta de diamantes. ¡Todos brindan menos {p}!",
    "{p} minó diamantes. ¡El resto, a beber!"
  ],
  "elytra_actions": [
    "{p} consiguió la primera Elytra. ¡Le toca elegir quién toma un shot!"
  ],
  "end_actions": [
    "Llegamos al End. ¡Ronda de shots para todos!"
  ],
  "ender_dragon_actions": [
    "{p} mató al Ender Dragon. ¡Shots de la victoria para todos!"
  ],
  "esmeralda_actions": [
    "{p} encontró una esmeralda reluciente. ¡Le toca elegir quién bebe!",
    "{p} encontró una esmeralda y los aldeanos ya están mirando. ¡Que elija quién bebe!",
    "{p} encontró esmeralda, el mineral más raro del Overworld. ¡Le toca elegir quién bebe!"
  ],
  "ferro_actions": [
    "{p} minó hierro de la suerte. ¡Le toca elegir quién bebe!",
    "{p} encontró el hierro premiado. ¡Que elija quién bebe!",
    "{p} minó hierro. ¡Se ganó el derecho a elegir quién bebe!",
    "{p} minó hierro y el RNG estuvo de su lado. ¡Le toca elegir quién bebe!"
  ],
  "first_join_actions": [
    "{p} entró por primera vez. ¡Shot de bienvenida!",
    "{p} acaba de llegar al servidor. ¡Un shot para entrar en calor!",
    "{p} apareció por primera vez. Regla número uno de la casa: ¡toma un shot!"
  ],
  "fortaleza_actions": [
    "{p} encontró la primera Fortaleza del Nether. ¡Todos beben!"
  ],
  "full_dima_actions": [
    "{p} consiguió la primera armadura completa de diamante. ¡Todos beben menos {p}!"
  ],
  "full_netherite_actions": [
    "{p} consiguió la primera armadura completa de netherite. ¡Ronda de shots para todos menos {p}!"
  ],
  "morte_actions": [
    "{p} murió. ¡Hasta el fondo!",
    "{p} mordió el polvo. ¡Hasta el fondo!",
    "{p} pasó a mejor vida. ¡Hasta el fondo!",
    "{p} murió. Sin llorar: ¡hasta el fondo!",
    "{p} ahora es solo un mensaje de muerte en el chat. ¡Hasta el fondo!",
    "{p} murió. Falta de skill. ¡Hasta el fondo!"
  ],
  "nether_actions": [
    "{p} descubrió el Nether. ¡Todos beben!"
  ],
  "obsidian_actions": [
    "{p} tuvo mala suerte con la obsidiana. ¡Le toca beber!",
    "{p} minó obsidiana y le salió caro. ¡A beber!",
    "{p} tardó tanto minando obsidiana que le dio sed. ¡Toma un trago!"
  ],
  "ouro_actions": [
    "{p} encontró oro de 24 quilates. ¡Le toca elegir quién bebe!",
    "{p} dio con una mina de oro. ¡Que elija quién bebe!",
    "{p} minó oro y los piglins lo aprueban. ¡Le toca elegir quién bebe!",
    "{p} ahora brilla con tanto oro. ¡Que elija quién bebe!"
  ],
  "passivos_actions": [
    "{p} mató a un mob inofensivo. ¡Bebe, monstruo!",
    "{p} mató a un animalito indefenso. ¡Toma un trago y piensa en lo que hiciste!",
    "{p} mató a un mob que no le hacía nada a nadie. Qué crueldad. ¡A beber!",
    "{p} se convirtió en el terror de los mobs pasivos. ¡Toma un trago!"
  ],
  "quebrou_actions": [
    "{p} rompió parte de su equipo. ¡F en el chat y a beber!",
    "{p} usó ese ítem hasta que se deshizo. ¡Un trago en su memoria!",
    "{p} rompió un ítem. ¿Le faltó Reparación? ¡A beber!",
    "{p} se despidió de un ítem. Un minuto de silencio y un trago."
  ],
  "return_actions": [
    "{p} mató a un Ghast con su propia bola de fuego. ¡Le toca elegir quién toma un shot!"
  ],
  "sem_morrer_actions": [
    "{p} lleva 10 minutos sin morir. Demasiada tranquilidad, ¡le toca beber!",
    "{p} no muere desde hace 10 minutos. Esto es sospechoso. ¡Toma un trago!",
    "{p} sobrevivió otros 10 minutos. ¡Un trago para celebrar!",
    "{p} está jugando demasiado a lo seguro. ¡Toma un trago!",
    "{p} pasó 10 minutos sin morir, ¿y el vaso sigue lleno? ¡Toma un trago!"
  ],
  "stronghold_actions": [
    "{p} encontró la Stronghold. El End está cerca, ¡todos beben!"
  ],
  "totem_actions": [
    "{p} engañó a la muerte con un Tótem de la inmortalidad. ¡Eso merece un trago!",
    "{p} volvió del más allá con un Tótem. ¡Toma un trago!",
    "{p} casi muere, pero el Tótem le salvó la vida. ¡Toma un trago!"
  ],
  "trade_actions": [
    "{p} hizo el primer intercambio con un aldeano. ¡Todos beben por el capitalismo!"
  ],
  "trial_actions": [
    "{p} encontró las Trial Chambers. ¡Todos beben antes de la pelea!"
  ],
  "warden_actions": [
    "{p} derrotó al Warden como una leyenda. ¡Ronda de shots para todos menos {p}!"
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
