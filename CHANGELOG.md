# Changelog

Todas as mudanças relevantes do **DrinkingCraft** são documentadas neste arquivo.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Para publicar no Modrinth, basta copiar tudo dentro do bloco da versão `## [X.Y]` mais recente abaixo (até o `---`).

---

## [4.1] - 2026-12-02

Minecraft Java Edition 26.3 (Wilderness Bound) — Data Pack format `121.0`.

### Adicionado

- Mensagens alternativas no chat para os 13 eventos mais frequentes: morrer, sobreviver 10 minutos, minerar diamante, ouro, esmeralda, ferro, carvão ou obsidian, quebrar um item, matar um mob passivo, usar um Totem da Imortalidade, entrar pela primeira vez e pegar uma Crafting Table atrasado. Cada um sorteia uma entre 3 e 6 mensagens, pra mesma piada não ficar se repetindo em sessões longas.

### Alterado

- Todos os títulos e mensagens do chat foram reescritos com uma linguagem mais natural de drinking game. Os títulos agora são `"Dá um gole"`, `"Dá um shot"`, `"Vira o copo"`, `"Todo mundo bebe"`, `"Rodada de shots"` e `"Escolhe a vítima"`, com `"Pra dar um gole"` / `"Pra dar um shot"` como subtítulos.
- `/function bebida:uninstall` também remove o novo scoreboard `variacao`, que sorteia as mensagens do chat (31 scoreboards no total).
- `pack.png` atualizado para o novo ícone em alta resolução do DrinkingCraft em todas as edições.
- Ordem de prioridade por tick ajustada para que a morte (`"Vira o copo"`) rode sempre após as checagens de mineração no mesmo tick, impedindo que o título de morte seja sobrescrito por alertas de minério.

### Corrigido

- Corrigido um caso extremo em `bebida:quebrou` no qual uma Elytra quebrando abaixo da durabilidade `1` poderia acionar ambos os critérios de durabilidade e disparar o aviso de beber duas vezes.
- Removido `minecraft:zombie_horse` da tag `#bebida:passivos`, já que cavalos-zumbi spawnam como montarias hostis no Minecraft 26.3 e não devem acionar penalidade de mob passivo.
- Adicionado nível mínimo explícito (`min: 1`) ao predicado de Toque Suave (`bebida:silk_touch`), seguindo o formato canônico de predicados do Minecraft 26.3.

---

## [4.0] - 2026-11-20

Minecraft Java Edition 26.3 (Wilderness Bound) — Data Pack format `121.0`.

### Adicionado

- Quatro novos eventos (em relação à 2.1): descobrir a Trial Chambers (todos bebem), matar o Warden pela primeira vez (todos dão um shot, menos quem matou), conseguir a primeira Elytra do servidor (escolhe alguém para dar um shot) e usar um Totem da Imortalidade (você bebe).
- Minério de ouro do Nether (`nether_gold_ore`) agora também conta para o evento de ouro.

### Alterado

- `pack.mcmeta`, advancements e predicados atualizados para o Minecraft Java Edition 26.3.
- Quebra de equipamentos reescrita com um único advancement revogável (`item_durability_changed` em `bebida:quebrou`), cobrindo automaticamente qualquer ferramenta, arma, armadura ou Elytra (que para em durabilidade `1`), incluindo itens de versões futuras.
- Detecção de mobs passivos migrada para advancement e tag própria (`#bebida:passivos`), cobrindo mobs recentes como Happy Ghast, Copper Golem, Nautilus e Sulfur Cube.
- Tempo de exibição dos títulos na tela aumentado para 3 segundos para facilitar a leitura.

### Performance

- Total de scoreboards reduzido de 123 para 30 e varreduras por tick reduzidas para apenas 16 seletores leves, deixando o datapack muito mais leve em servidores multiplayer.

### Corrigido

- Todos os seletores `@p` foram substituídos por `@s`, garantindo que títulos e mensagens apontem sempre para o jogador correto em multiplayer.
- Sons de eventos coletivos agora tocam na posição de cada jogador, para que jogadores distantes de quem ativou o evento também ouçam.
- Eventos sem subtítulo agora limpam o texto anterior, impedindo que avisos como `"Menos você"` reapareçam no alerta seguinte.
- O marco do bioma de Cogumelos agora grava sua própria trava em vez de bloquear o marco de Full Diamante por engano.
- A primeira troca com Villager agora dispara apenas uma vez por mundo.
- Na Crafting Table, o primeiro jogador não pode mais acionar o shot e a chance de `33%` no mesmo gatilho.
- Ajustados o título e subtítulo invertidos do Ancient Debris, o som do Return to Sender e pequenos erros de digitação nas mensagens.
- Jogadores já conectados no momento de instalar o datapack ou executar `/reload` não recebem mais o shot de primeira entrada no meio da sessão.
- Morrer agora também zera o contador de 10 minutos sem morrer.
- `/function bebida:uninstall` atualizado para remover todos os 30 scoreboards, 18 advancements e tags desta versão.

### Atualizando

- Se você estiver atualizando um mundo antigo da `2.1` e quiser limpar os scoreboards descontinuados, execute `/function bebida:uninstall` antes de substituir o arquivo (observação: isso também reseta os marcos únicos do mundo).

---

## [2.1] - 2024-10-10

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Alterado

- Probabilidades ajustadas para minerar Ferro (`4%`) e Carvão (`3%`).

---

## [2.0] - 2024-10-10

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Adicionado

- Minerar Esmeralda (`7.5%` de chance) permite escolher alguém para beber.
- Minerar Ouro (`7.5%` de chance) permite escolher alguém para beber.
- Primeira Crafting Table dos demais jogadores agora tem `33%` de chance de fazer beber.

### Alterado

- Condições existentes rebalanceadas para deixar as partidas multiplayer mais competitivas (obrigado Killer_Demon).

---

## [1.1] - 2024-10-07

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Adicionado

- Avisos sonoros adicionados a todas as ações de bebida.
- Comando `/function bebida:uninstall` adicionado para limpeza do mundo.
- Seis novas condições: matar mob passivo (`5%` de chance de beber), primeiro Ancient Debris, primeiro Full Netherite, primeiro Return to Sender (Ghast), primeira Fortaleza do Nether e troca com Villager.

### Alterado

- Projeto renomeado oficialmente de `BebadoCraft` para **DrinkingCraft** em todas as mensagens.
- Ajustado o tempo de exibição dos alertas na tela.

---

## [1.0] - 2024-10-03

Minecraft Java Edition 1.21 – 1.21.1 — Data Pack format `48`.

### Adicionado

- Lançamento inicial em português (`BebadoCraft`) com eventos de mineração, marcos únicos de progressão, penalidade de morte e sobrevivência de 10 minutos.
