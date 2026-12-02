title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Dá um gole","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 5 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..5
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" passou 10 minutos sem morrer. Tá confortável demais, dá um gole!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" não morre faz 10 minutos. Isso é suspeito, dá um gole!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" sobreviveu mais 10 minutos. Dá um gole pra comemorar!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" tá jogando seguro demais. 10 minutos sem morrer, dá um gole!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 5 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" não morreu nos últimos 10 minutos e o copo ainda tá cheio? Dá um gole!","color":"dark_aqua","bold":false}]

scoreboard players reset @s sem_morrer
