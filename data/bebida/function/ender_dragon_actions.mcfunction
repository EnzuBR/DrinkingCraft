title @a times 10t 60t 20t

title @a subtitle {"text":""}

title @a title {"text":"Ronda de shots","color":"gold","bold":true}

execute as @a at @s run playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_purple","bold":false},{"text":" mató al Ender Dragon. ¡Shots de la victoria para todos!","color":"dark_purple","bold":false}]

scoreboard players set $global ender_dragon 0
