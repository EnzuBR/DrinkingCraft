import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chatRe } from './messages.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const TEST_DIR = path.resolve(__dirname, '..');
export const REPO_ROOT = path.resolve(TEST_DIR, '..');
export const RELEASES_DIR = path.join(REPO_ROOT, 'releases');
export const SHARED_TEST_JRE_DIR = path.join(REPO_ROOT, 'test', '.runtime', 'jre25');

export const RUNTIME_DIR = path.join(TEST_DIR, '.runtime');
export const DOWNLOADS_DIR = path.join(RUNTIME_DIR, 'downloads');
export const JRE_DIR = path.join(RUNTIME_DIR, 'jre25');
export const JAR_INSPECT_DIR = path.join(RUNTIME_DIR, 'jar-inspect');
export const VIAPROXY_DIR = path.join(RUNTIME_DIR, 'viaproxy');
export const VIAPROXY_JAR_PATH = path.join(VIAPROXY_DIR, 'ViaProxy.jar');
export const SERVERS_DIR = path.join(TEST_DIR, 'servers');
export const VERSIONS_CACHE_PATH = path.join(RUNTIME_DIR, 'versions.json');

export const MC_VERSION = '26.3';
export const SUPPORTED_LOADERS = ['fabric', 'neoforge', 'forge'];

export const SERVER_HOST = '127.0.0.1';
export const BACKEND_PORT = Number.parseInt(process.env.MC_BACKEND_PORT || '25570', 10);
export const MC_PORT = Number.parseInt(process.env.MC_PORT || '25571', 10);
export const RCON_PORT = Number.parseInt(process.env.MC_RCON_PORT || '25580', 10);
export const RCON_PASSWORD = process.env.MC_RCON_PASSWORD || 'drinkingcraft_mod_test_rcon';
export const BOT_VERSION = process.env.MC_BOT_VERSION || '26.1';

export const USER_AGENT = 'DrinkingCraft-ModTestHarness/1.0.0 (https://github.com/EnzuBR/DrinkingCraft)';

export const BOT_ALPHA = 'BotAlpha';
export const BOT_BETA = 'BotBeta';

export const ARENA_POS = { x: 10.5, y: 100, z: 10.5 };
export const DISTANT_POS = { x: 150.5, y: 100, z: 0.5 };
export const DIG_BLOCK_POS = { x: 10, y: 101, z: 12 };
export const BOT_LOOK_BLOCK_POS = { x: 10.5, y: 100, z: 10.5 };

export function getLoaderPaths(loader) {
  const serverDir = path.join(SERVERS_DIR, loader);
  const worldDir = path.join(serverDir, 'world');
  return {
    serverDir,
    modsDir: path.join(serverDir, 'mods'),
    worldDir,
    datapacksDir: path.join(worldDir, 'datapacks'),
  };
}

export const EXPECTED_GLOBAL_OBJECTIVES = [
  'full_dima',
  'full_netherite',
  'debris',
  'nether',
  'ender_dragon',
  'end',
  'stronghold',
  'crafting',
  'cogu',
  'return',
  'fortaleza',
  'trade',
  'trial',
  'warden',
  'elytra_first',
];

export const EXPECTED_MINING_OBJECTIVES = [
  'diamante',
  'diamante_deep',
  'obsidian',
  'obsidian_cry',
  'ferro',
  'ferro_deep',
  'carvao',
  'carvao_deep',
  'ouro',
  'ouro_deep',
  'ouro_nether',
  'esmeralda',
  'esmeralda_deep',
];

export const EXPECTED_CONTINUOUS_OBJECTIVES = [
  'mortes',
  'sem_morrer',
];

export const EXPECTED_OBJECTIVES = [
  ...EXPECTED_GLOBAL_OBJECTIVES,
  ...EXPECTED_MINING_OBJECTIVES,
  ...EXPECTED_CONTINUOUS_OBJECTIVES,
];

export const EXPECTED_ADVANCEMENTS = [
  'cogu',
  'crafting',
  'debris',
  'elytra',
  'end',
  'ender_dragon',
  'fortaleza',
  'full_dima',
  'full_netherite',
  'nether',
  'passivos',
  'quebrou',
  'return',
  'stronghold',
  'totem',
  'trade',
  'trial',
  'warden',
];

export const LOCALES = {
  en: {
    lang: 'en',
    titles: {
      takeAShot: 'Take a shot',
      drink: 'Take a sip',
      drinkItAll: 'Finish your drink',
      everyoneDrinks: 'Everyone drinks',
      everyoneShot: 'Round of shots',
      chooseSomeone: 'Pick your victim',
    },
    subtitles: {
      toDrink: 'They take a sip',
      toTakeAShot: 'They take a shot',
      exceptYou: 'Except you',
      exceptPlayer: (player) => `Except ${player}`,
    },
    chat: {
      firstJoin: (player) => chatRe('en', 'first_join_actions', player),
      firstJoinAny: chatRe('en', 'first_join_actions'),
      fullDima: (player) => chatRe('en', 'full_dima_actions', player),
      debris: (player) => chatRe('en', 'debris_actions', player),
      obsidian: chatRe('en', 'obsidian_actions'),
      morte: (player) => chatRe('en', 'morte_actions', player),
      semMorrer: (player) => chatRe('en', 'sem_morrer_actions', player),
      semMorrerAny: chatRe('en', 'sem_morrer_actions'),
      quebrou: (player) => chatRe('en', 'quebrou_actions', player),
      quebrouAny: chatRe('en', 'quebrou_actions'),
      crafting1: chatRe('en', 'crafting_actions'),
      crafting2: (player) => chatRe('en', 'crafting_actions2', player),
      crafting2Any: chatRe('en', 'crafting_actions2'),
      totem: (player) => chatRe('en', 'totem_actions', player),
      passivos: (player) => chatRe('en', 'passivos_actions', player),
      passivosAny: chatRe('en', 'passivos_actions'),
    },
    globalMilestones: [
      {
        name: 'full_dima',
        adv: 'full_dima',
        globalObj: 'full_dima',
        scope: 'everyone_except',
        title: 'Everyone drinks',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'full_dima_actions').source,
      },
      {
        name: 'debris',
        adv: 'debris',
        globalObj: 'debris',
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'debris_actions').source,
      },
      {
        name: 'elytra',
        adv: 'elytra',
        globalObj: 'elytra_first',
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'elytra_actions').source,
      },
      {
        name: 'full_netherite',
        adv: 'full_netherite',
        globalObj: 'full_netherite',
        scope: 'everyone_except',
        title: 'Round of shots',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'full_netherite_actions').source,
      },
      {
        name: 'nether',
        adv: 'nether',
        globalObj: 'nether',
        scope: 'everyone',
        title: 'Everyone drinks',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'nether_actions').source,
      },
      {
        name: 'end',
        adv: 'end',
        globalObj: 'end',
        scope: 'everyone',
        title: 'Round of shots',
        subtitle: '',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'end_actions').source,
      },
      {
        name: 'warden',
        adv: 'warden',
        globalObj: 'warden',
        scope: 'everyone_except',
        title: 'Round of shots',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'warden_actions').source,
      },
      {
        name: 'cogu',
        adv: 'cogu',
        globalObj: 'cogu',
        scope: 'everyone_except',
        title: 'Everyone drinks',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'cogu_actions').source,
      },
      {
        name: 'fortaleza',
        adv: 'fortaleza',
        globalObj: 'fortaleza',
        scope: 'everyone',
        title: 'Everyone drinks',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'fortaleza_actions').source,
      },
      {
        name: 'stronghold',
        adv: 'stronghold',
        globalObj: 'stronghold',
        scope: 'everyone',
        title: 'Everyone drinks',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'stronghold_actions').source,
      },
      {
        name: 'trial',
        adv: 'trial',
        globalObj: 'trial',
        scope: 'everyone',
        title: 'Everyone drinks',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'trial_actions').source,
      },
      {
        name: 'trade',
        adv: 'trade',
        globalObj: 'trade',
        scope: 'everyone',
        title: 'Everyone drinks',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'trade_actions').source,
      },
      {
        name: 'ender_dragon',
        adv: 'ender_dragon',
        globalObj: 'ender_dragon',
        scope: 'everyone',
        title: 'Round of shots',
        subtitle: '',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'ender_dragon_actions').source,
      },
      {
        name: 'return',
        adv: 'return',
        globalObj: 'return',
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('en', 'return_actions').source,
      },
    ],
    miningOrbits: [
      {
        fnName: 'diamante',
        checksSilkTouch: true,
        chance: 0.25,
        scope: 'everyone_except',
        title: 'Everyone drinks',
        sound: 'entity.player.levelup',
        chatContains: chatRe('en', 'diamante_actions').source,
        variants: [
          { obj: 'diamante', block: 'minecraft:diamond_ore' },
          { obj: 'diamante_deep', block: 'minecraft:deepslate_diamond_ore' },
        ],
      },
      {
        fnName: 'ouro',
        checksSilkTouch: true,
        chance: 0.075,
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a sip',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('en', 'ouro_actions').source,
        variants: [
          { obj: 'ouro', block: 'minecraft:gold_ore' },
          { obj: 'ouro_deep', block: 'minecraft:deepslate_gold_ore' },
          { obj: 'ouro_nether', block: 'minecraft:nether_gold_ore' },
        ],
      },
      {
        fnName: 'esmeralda',
        checksSilkTouch: true,
        chance: 0.075,
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a sip',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('en', 'esmeralda_actions').source,
        variants: [
          { obj: 'esmeralda', block: 'minecraft:emerald_ore' },
          { obj: 'esmeralda_deep', block: 'minecraft:deepslate_emerald_ore' },
        ],
      },
      {
        fnName: 'ferro',
        checksSilkTouch: true,
        chance: 0.04,
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a sip',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('en', 'ferro_actions').source,
        variants: [
          { obj: 'ferro', block: 'minecraft:iron_ore' },
          { obj: 'ferro_deep', block: 'minecraft:deepslate_iron_ore' },
        ],
      },
      {
        fnName: 'carvao',
        checksSilkTouch: true,
        chance: 0.03,
        scope: 'self_only',
        title: 'Pick your victim',
        subtitle: 'They take a sip',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('en', 'carvao_actions').source,
        variants: [
          { obj: 'carvao', block: 'minecraft:coal_ore' },
          { obj: 'carvao_deep', block: 'minecraft:deepslate_coal_ore' },
        ],
      },
      {
        fnName: 'obsidian',
        checksSilkTouch: false,
        chance: 0.05,
        scope: 'self_only',
        title: 'Take a sip',
        subtitle: '',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('en', 'obsidian_actions').source,
        variants: [
          { obj: 'obsidian', block: 'minecraft:obsidian' },
          { obj: 'obsidian_cry', block: 'minecraft:crying_obsidian' },
        ],
      },
    ],
  },
  pt: {
    lang: 'pt',
    titles: {
      takeAShot: 'Dá um shot',
      drink: 'Dá um gole',
      drinkItAll: 'Vira o copo',
      everyoneDrinks: 'Todo mundo bebe',
      everyoneShot: 'Rodada de shots',
      chooseSomeone: 'Escolhe a vítima',
    },
    subtitles: {
      toDrink: 'Pra dar um gole',
      toTakeAShot: 'Pra dar um shot',
      exceptYou: 'Menos você',
      exceptPlayer: (player) => `Menos ${player}`,
    },
    chat: {
      firstJoin: (player) => chatRe('pt', 'first_join_actions', player),
      firstJoinAny: chatRe('pt', 'first_join_actions'),
      fullDima: (player) => chatRe('pt', 'full_dima_actions', player),
      debris: (player) => chatRe('pt', 'debris_actions', player),
      obsidian: chatRe('pt', 'obsidian_actions'),
      morte: (player) => chatRe('pt', 'morte_actions', player),
      semMorrer: (player) => chatRe('pt', 'sem_morrer_actions', player),
      semMorrerAny: chatRe('pt', 'sem_morrer_actions'),
      quebrou: (player) => chatRe('pt', 'quebrou_actions', player),
      quebrouAny: chatRe('pt', 'quebrou_actions'),
      crafting1: chatRe('pt', 'crafting_actions'),
      crafting2: (player) => chatRe('pt', 'crafting_actions2', player),
      crafting2Any: chatRe('pt', 'crafting_actions2'),
      totem: (player) => chatRe('pt', 'totem_actions', player),
      passivos: (player) => chatRe('pt', 'passivos_actions', player),
      passivosAny: chatRe('pt', 'passivos_actions'),
    },
    globalMilestones: [
      {
        name: 'full_dima',
        adv: 'full_dima',
        globalObj: 'full_dima',
        scope: 'everyone_except',
        title: 'Todo mundo bebe',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'full_dima_actions').source,
      },
      {
        name: 'debris',
        adv: 'debris',
        globalObj: 'debris',
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'debris_actions').source,
      },
      {
        name: 'elytra',
        adv: 'elytra',
        globalObj: 'elytra_first',
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'elytra_actions').source,
      },
      {
        name: 'full_netherite',
        adv: 'full_netherite',
        globalObj: 'full_netherite',
        scope: 'everyone_except',
        title: 'Rodada de shots',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'full_netherite_actions').source,
      },
      {
        name: 'nether',
        adv: 'nether',
        globalObj: 'nether',
        scope: 'everyone',
        title: 'Todo mundo bebe',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'nether_actions').source,
      },
      {
        name: 'end',
        adv: 'end',
        globalObj: 'end',
        scope: 'everyone',
        title: 'Rodada de shots',
        subtitle: '',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'end_actions').source,
      },
      {
        name: 'warden',
        adv: 'warden',
        globalObj: 'warden',
        scope: 'everyone_except',
        title: 'Rodada de shots',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'warden_actions').source,
      },
      {
        name: 'cogu',
        adv: 'cogu',
        globalObj: 'cogu',
        scope: 'everyone_except',
        title: 'Todo mundo bebe',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'cogu_actions').source,
      },
      {
        name: 'fortaleza',
        adv: 'fortaleza',
        globalObj: 'fortaleza',
        scope: 'everyone',
        title: 'Todo mundo bebe',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'fortaleza_actions').source,
      },
      {
        name: 'stronghold',
        adv: 'stronghold',
        globalObj: 'stronghold',
        scope: 'everyone',
        title: 'Todo mundo bebe',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'stronghold_actions').source,
      },
      {
        name: 'trial',
        adv: 'trial',
        globalObj: 'trial',
        scope: 'everyone',
        title: 'Todo mundo bebe',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'trial_actions').source,
      },
      {
        name: 'trade',
        adv: 'trade',
        globalObj: 'trade',
        scope: 'everyone',
        title: 'Todo mundo bebe',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'trade_actions').source,
      },
      {
        name: 'ender_dragon',
        adv: 'ender_dragon',
        globalObj: 'ender_dragon',
        scope: 'everyone',
        title: 'Rodada de shots',
        subtitle: '',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'ender_dragon_actions').source,
      },
      {
        name: 'return',
        adv: 'return',
        globalObj: 'return',
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('pt', 'return_actions').source,
      },
    ],
    miningOrbits: [
      {
        fnName: 'diamante',
        checksSilkTouch: true,
        chance: 0.25,
        scope: 'everyone_except',
        title: 'Todo mundo bebe',
        sound: 'entity.player.levelup',
        chatContains: chatRe('pt', 'diamante_actions').source,
        variants: [
          { obj: 'diamante', block: 'minecraft:diamond_ore' },
          { obj: 'diamante_deep', block: 'minecraft:deepslate_diamond_ore' },
        ],
      },
      {
        fnName: 'ouro',
        checksSilkTouch: true,
        chance: 0.075,
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um gole',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('pt', 'ouro_actions').source,
        variants: [
          { obj: 'ouro', block: 'minecraft:gold_ore' },
          { obj: 'ouro_deep', block: 'minecraft:deepslate_gold_ore' },
          { obj: 'ouro_nether', block: 'minecraft:nether_gold_ore' },
        ],
      },
      {
        fnName: 'esmeralda',
        checksSilkTouch: true,
        chance: 0.075,
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um gole',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('pt', 'esmeralda_actions').source,
        variants: [
          { obj: 'esmeralda', block: 'minecraft:emerald_ore' },
          { obj: 'esmeralda_deep', block: 'minecraft:deepslate_emerald_ore' },
        ],
      },
      {
        fnName: 'ferro',
        checksSilkTouch: true,
        chance: 0.04,
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um gole',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('pt', 'ferro_actions').source,
        variants: [
          { obj: 'ferro', block: 'minecraft:iron_ore' },
          { obj: 'ferro_deep', block: 'minecraft:deepslate_iron_ore' },
        ],
      },
      {
        fnName: 'carvao',
        checksSilkTouch: true,
        chance: 0.03,
        scope: 'self_only',
        title: 'Escolhe a vítima',
        subtitle: 'Pra dar um gole',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('pt', 'carvao_actions').source,
        variants: [
          { obj: 'carvao', block: 'minecraft:coal_ore' },
          { obj: 'carvao_deep', block: 'minecraft:deepslate_coal_ore' },
        ],
      },
      {
        fnName: 'obsidian',
        checksSilkTouch: false,
        chance: 0.05,
        scope: 'self_only',
        title: 'Dá um gole',
        subtitle: '',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('pt', 'obsidian_actions').source,
        variants: [
          { obj: 'obsidian', block: 'minecraft:obsidian' },
          { obj: 'obsidian_cry', block: 'minecraft:crying_obsidian' },
        ],
      },
    ],
  },
  es: {
    lang: 'es',
    titles: {
      takeAShot: 'Toma un shot',
      drink: 'Toma un trago',
      drinkItAll: 'Hasta el fondo',
      everyoneDrinks: 'Todos beben',
      everyoneShot: 'Ronda de shots',
      chooseSomeone: 'Elige a tu víctima',
    },
    subtitles: {
      toDrink: 'Que tome un trago',
      toTakeAShot: 'Que tome un shot',
      exceptYou: 'Menos tú',
      exceptPlayer: (player) => `Menos ${player}`,
    },
    chat: {
      firstJoin: (player) => chatRe('es', 'first_join_actions', player),
      firstJoinAny: chatRe('es', 'first_join_actions'),
      fullDima: (player) => chatRe('es', 'full_dima_actions', player),
      debris: (player) => chatRe('es', 'debris_actions', player),
      obsidian: chatRe('es', 'obsidian_actions'),
      morte: (player) => chatRe('es', 'morte_actions', player),
      semMorrer: (player) => chatRe('es', 'sem_morrer_actions', player),
      semMorrerAny: chatRe('es', 'sem_morrer_actions'),
      quebrou: (player) => chatRe('es', 'quebrou_actions', player),
      quebrouAny: chatRe('es', 'quebrou_actions'),
      crafting1: chatRe('es', 'crafting_actions'),
      crafting2: (player) => chatRe('es', 'crafting_actions2', player),
      crafting2Any: chatRe('es', 'crafting_actions2'),
      totem: (player) => chatRe('es', 'totem_actions', player),
      passivos: (player) => chatRe('es', 'passivos_actions', player),
      passivosAny: chatRe('es', 'passivos_actions'),
    },
    globalMilestones: [
      {
        name: 'full_dima',
        adv: 'full_dima',
        globalObj: 'full_dima',
        scope: 'everyone_except',
        title: 'Todos beben',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'full_dima_actions').source,
      },
      {
        name: 'debris',
        adv: 'debris',
        globalObj: 'debris',
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'debris_actions').source,
      },
      {
        name: 'elytra',
        adv: 'elytra',
        globalObj: 'elytra_first',
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'elytra_actions').source,
      },
      {
        name: 'full_netherite',
        adv: 'full_netherite',
        globalObj: 'full_netherite',
        scope: 'everyone_except',
        title: 'Ronda de shots',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'full_netherite_actions').source,
      },
      {
        name: 'nether',
        adv: 'nether',
        globalObj: 'nether',
        scope: 'everyone',
        title: 'Todos beben',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'nether_actions').source,
      },
      {
        name: 'end',
        adv: 'end',
        globalObj: 'end',
        scope: 'everyone',
        title: 'Ronda de shots',
        subtitle: '',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'end_actions').source,
      },
      {
        name: 'warden',
        adv: 'warden',
        globalObj: 'warden',
        scope: 'everyone_except',
        title: 'Ronda de shots',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'warden_actions').source,
      },
      {
        name: 'cogu',
        adv: 'cogu',
        globalObj: 'cogu',
        scope: 'everyone_except',
        title: 'Todos beben',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'cogu_actions').source,
      },
      {
        name: 'fortaleza',
        adv: 'fortaleza',
        globalObj: 'fortaleza',
        scope: 'everyone',
        title: 'Todos beben',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'fortaleza_actions').source,
      },
      {
        name: 'stronghold',
        adv: 'stronghold',
        globalObj: 'stronghold',
        scope: 'everyone',
        title: 'Todos beben',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'stronghold_actions').source,
      },
      {
        name: 'trial',
        adv: 'trial',
        globalObj: 'trial',
        scope: 'everyone',
        title: 'Todos beben',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'trial_actions').source,
      },
      {
        name: 'trade',
        adv: 'trade',
        globalObj: 'trade',
        scope: 'everyone',
        title: 'Todos beben',
        subtitle: '',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'trade_actions').source,
      },
      {
        name: 'ender_dragon',
        adv: 'ender_dragon',
        globalObj: 'ender_dragon',
        scope: 'everyone',
        title: 'Ronda de shots',
        subtitle: '',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'ender_dragon_actions').source,
      },
      {
        name: 'return',
        adv: 'return',
        globalObj: 'return',
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un shot',
        sound: 'entity.wither.ambient',
        chatContains: chatRe('es', 'return_actions').source,
      },
    ],
    miningOrbits: [
      {
        fnName: 'diamante',
        checksSilkTouch: true,
        chance: 0.25,
        scope: 'everyone_except',
        title: 'Todos beben',
        sound: 'entity.player.levelup',
        chatContains: chatRe('es', 'diamante_actions').source,
        variants: [
          { obj: 'diamante', block: 'minecraft:diamond_ore' },
          { obj: 'diamante_deep', block: 'minecraft:deepslate_diamond_ore' },
        ],
      },
      {
        fnName: 'ouro',
        checksSilkTouch: true,
        chance: 0.075,
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un trago',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('es', 'ouro_actions').source,
        variants: [
          { obj: 'ouro', block: 'minecraft:gold_ore' },
          { obj: 'ouro_deep', block: 'minecraft:deepslate_gold_ore' },
          { obj: 'ouro_nether', block: 'minecraft:nether_gold_ore' },
        ],
      },
      {
        fnName: 'esmeralda',
        checksSilkTouch: true,
        chance: 0.075,
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un trago',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('es', 'esmeralda_actions').source,
        variants: [
          { obj: 'esmeralda', block: 'minecraft:emerald_ore' },
          { obj: 'esmeralda_deep', block: 'minecraft:deepslate_emerald_ore' },
        ],
      },
      {
        fnName: 'ferro',
        checksSilkTouch: true,
        chance: 0.04,
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un trago',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('es', 'ferro_actions').source,
        variants: [
          { obj: 'ferro', block: 'minecraft:iron_ore' },
          { obj: 'ferro_deep', block: 'minecraft:deepslate_iron_ore' },
        ],
      },
      {
        fnName: 'carvao',
        checksSilkTouch: true,
        chance: 0.03,
        scope: 'self_only',
        title: 'Elige a tu víctima',
        subtitle: 'Que tome un trago',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('es', 'carvao_actions').source,
        variants: [
          { obj: 'carvao', block: 'minecraft:coal_ore' },
          { obj: 'carvao_deep', block: 'minecraft:deepslate_coal_ore' },
        ],
      },
      {
        fnName: 'obsidian',
        checksSilkTouch: false,
        chance: 0.05,
        scope: 'self_only',
        title: 'Toma un trago',
        subtitle: '',
        sound: 'entity.experience_orb.pickup',
        chatContains: chatRe('es', 'obsidian_actions').source,
        variants: [
          { obj: 'obsidian', block: 'minecraft:obsidian' },
          { obj: 'obsidian_cry', block: 'minecraft:crying_obsidian' },
        ],
      },
    ],
  },
};

function findJarFilesRecursive(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findJarFilesRecursive(fullPath));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.jar')) {
      results.push({ fullPath, mtimeMs: fs.statSync(fullPath).mtimeMs });
    }
  }
  return results;
}

function parseLoaderList(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (!raw || raw === 'all') return [...SUPPORTED_LOADERS];
  const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (!SUPPORTED_LOADERS.includes(part)) {
      throw new Error(`Unsupported loader "${part}". Expected one of: ${SUPPORTED_LOADERS.join(', ')}, or "all".`);
    }
  }
  return [...new Set(parts)];
}

export function parseArgs(argv = process.argv.slice(2)) {
  const opts = {
    jar: null,
    loaders: [...SUPPORTED_LOADERS],
    lang: 'auto',
    only: null,
    keepWorld: false,
    skipDownload: false,
    verbose: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--keep-world') {
      opts.keepWorld = true;
    } else if (arg === '--skip-download') {
      opts.skipDownload = true;
    } else if (arg === '--verbose' || arg === '-v') {
      opts.verbose = true;
    } else if (arg === '--only' && i + 1 < argv.length) {
      opts.only = argv[++i];
    } else if (arg.startsWith('--only=')) {
      opts.only = arg.slice('--only='.length);
    } else if (arg === '--jar' && i + 1 < argv.length) {
      opts.jar = argv[++i];
    } else if (arg.startsWith('--jar=')) {
      opts.jar = arg.slice('--jar='.length);
    } else if (arg === '--loader' && i + 1 < argv.length) {
      opts.loaders = parseLoaderList(argv[++i]);
    } else if (arg.startsWith('--loader=')) {
      opts.loaders = parseLoaderList(arg.slice('--loader='.length));
    } else if (arg === '--lang' && i + 1 < argv.length) {
      opts.lang = argv[++i].toLowerCase();
    } else if (arg.startsWith('--lang=')) {
      opts.lang = arg.slice('--lang='.length).toLowerCase();
    }
  }

  if (!['auto', 'en', 'pt', 'es'].includes(opts.lang)) {
    throw new Error(`Unsupported --lang "${opts.lang}". Expected auto, en, pt, or es.`);
  }
  return opts;
}

export function resolveTargetJar(jarArg = null) {
  if (jarArg) {
    const candidates = path.isAbsolute(jarArg)
      ? [jarArg]
      : [path.resolve(REPO_ROOT, jarArg), path.resolve(TEST_DIR, jarArg), path.resolve(process.cwd(), jarArg)];
    const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
    if (!found) {
      throw new Error(`Specified mod JAR not found: ${jarArg}`);
    }
    return found;
  }

  if (!fs.existsSync(RELEASES_DIR)) {
    throw new Error(`Releases directory not found: ${RELEASES_DIR}`);
  }
  const jars = findJarFilesRecursive(RELEASES_DIR).sort((a, b) => b.mtimeMs - a.mtimeMs);

  if (jars.length === 0) {
    throw new Error(`No .jar file found in ${RELEASES_DIR}. Pass --jar <path>.`);
  }
  return jars[0].fullPath;
}
