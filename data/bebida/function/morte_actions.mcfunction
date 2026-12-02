title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Vira o copo","color":"gold","bold":true}

playsound minecraft:block.anvil.place player @s ~ ~ ~ 1 1

# Sorteia uma das 6 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..6
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" morreu. Vira o copo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" foi de base. Vira o copo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" passou dessa pra melhor. Vira o copo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" morreu. Sem choro, vira o copo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 5 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" virou estatística. Agora vira o copo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 6 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" morreu e já virou estampa de camisa de saudade. Vira o copo!","color":"dark_red","bold":false}]

scoreboard players reset @s mortes
scoreboard players reset @s sem_morrer
