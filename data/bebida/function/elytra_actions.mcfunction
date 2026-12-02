title @s times 10t 60t 20t

title @s subtitle {"text":"Que tome un shot","color":"white","bold":false}

title @s title {"text":"Elige a tu víctima","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_purple","bold":false},{"text":" consiguió la primera Elytra. ¡Le toca elegir quién toma un shot!","color":"dark_purple","bold":false}]

scoreboard players set $global elytra_first 0
