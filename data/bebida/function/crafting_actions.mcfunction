title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Toma un shot","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" ya consiguió una mesa de crafteo. ¿Se cree que esto es un speedrun? ¡Toma un shot y relájate!","color":"dark_aqua","bold":false}]

scoreboard players set $global crafting 0
