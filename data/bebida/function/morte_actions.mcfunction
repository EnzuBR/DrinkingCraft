title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Hasta el fondo","color":"gold","bold":true}

playsound minecraft:block.anvil.place player @s ~ ~ ~ 1 1

# Sorteia uma das 6 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..6
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" murió. ¡Hasta el fondo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" mordió el polvo. ¡Hasta el fondo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" pasó a mejor vida. ¡Hasta el fondo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" murió. Sin llorar: ¡hasta el fondo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 5 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" ahora es solo un mensaje de muerte en el chat. ¡Hasta el fondo!","color":"dark_red","bold":false}]
execute if score $msg variacao matches 6 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" murió. Falta de skill. ¡Hasta el fondo!","color":"dark_red","bold":false}]

scoreboard players reset @s mortes
scoreboard players reset @s sem_morrer
