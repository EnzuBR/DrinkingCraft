title @s times 10t 60t 20t

title @s subtitle {"text":"Que tome un shot","color":"white","bold":false}

title @s title {"text":"Elige a tu víctima","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" mató a un Ghast con su propia bola de fuego. ¡Le toca elegir quién toma un shot!","color":"dark_red","bold":false}]

scoreboard players set $global return 0
