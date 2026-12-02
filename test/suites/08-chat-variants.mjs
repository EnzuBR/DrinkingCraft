import assert from 'node:assert/strict';
import {
  ARENA_POS,
  BOT_ALPHA,
  BOT_BETA,
  SERVER_HOST,
  MC_PORT,
  BOT_VERSION,
} from '../lib/config.mjs';
import { preparePlayer, waitForCondition, ensureBotsConnected, sleep } from '../lib/bot.mjs';
import { CHAT_VARIANTS } from '../lib/messages.mjs';

const TRIGGERS_PER_EVENT = 60;
const PREFIX = '<DrinkingCraft> ';

async function runVariantChecks(server, alpha, beta) {
  const events = Object.entries(CHAT_VARIANTS).filter(([, variants]) => variants.length > 1);
  assert.ok(events.length > 0, 'Expected at least one event with alternate chat lines');

  for (const [event, variants] of events) {
    const expected = variants.map((v) => PREFIX + v.split('{p}').join(BOT_ALPHA));
    alpha.recorder.clear();
    beta.recorder.clear();

    for (let i = 0; i < TRIGGERS_PER_EVENT; i++) {
      await server.cmd(`execute as ${BOT_ALPHA} at @s run function bebida:${event}`);
    }

    const ours = (bot) => bot.recorder.chats.map((c) => c.text).filter((t) => t.startsWith(PREFIX));
    await waitForCondition(
      () => ours(alpha).length >= TRIGGERS_PER_EVENT && ours(beta).length >= TRIGGERS_PER_EVENT,
      `${event}: ${TRIGGERS_PER_EVENT} chat lines on both bots`,
      15000,
    );
    await sleep(300);

    for (const bot of [alpha, beta]) {
      const lines = ours(bot);
      assert.equal(lines.length, TRIGGERS_PER_EVENT, `${event}: expected exactly one chat line per trigger, got ${lines.length}`);
      for (const line of lines) {
        assert.ok(expected.includes(line), `${event}: unexpected chat line "${line}"`);
      }
      const seen = new Set(lines);
      assert.equal(seen.size, variants.length, `${event}: expected all ${variants.length} versions in ${TRIGGERS_PER_EVENT} triggers, saw ${seen.size}`);
      const leaked = bot.recorder.chats.map((c) => c.text).filter((t) => !t.startsWith(PREFIX));
      assert.deepEqual(leaked, [], `${event}: unexpected non-DrinkingCraft chat (random feedback leak?)`);
    }
  }

  // Estado colateral das funcoes de acao chamadas acima (morte/sem_morrer resetam scores)
  await server.cmd(`scoreboard players reset ${BOT_ALPHA} mortes`);
  await server.cmd(`scoreboard players reset ${BOT_ALPHA} sem_morrer`);
}

export function registerSuite08(suite, test) {
  suite('08 - Chat message variants ($msg variacao)', () => {
    test('Each event with alternate chat lines sends exactly one known line per trigger and rolls every version', async (ctx) => {
      const { server } = ctx;
      const { alpha, beta } = await ensureBotsConnected(ctx, {
        host: SERVER_HOST,
        port: MC_PORT,
        version: BOT_VERSION,
        alphaName: BOT_ALPHA,
        betaName: BOT_BETA,
      });
      await preparePlayer(server.rcon, alpha, { ...ARENA_POS, gamemode: 'survival' });
      await preparePlayer(server.rcon, beta, { ...ARENA_POS, gamemode: 'survival' });

      // 07-uninstall termina com o datapack desativado: reativa só durante esta suíte e limpa no final
      const wasEnabled = /\[file\/DrinkingCraft/.test(await server.cmd('datapack list enabled'));
      if (!wasEnabled) {
        await server.cmd('datapack enable "file/DrinkingCraft"');
        await sleep(600);
      }
      try {
        await runVariantChecks(server, alpha, beta);
      } finally {
        if (!wasEnabled) {
          await server.cmd('tick freeze');
          try {
            await server.cmd('function bebida:uninstall');
            await server.cmd('datapack disable "file/DrinkingCraft"');
          } finally {
            await server.cmd('tick unfreeze');
          }
        }
      }
    });
  });
}
