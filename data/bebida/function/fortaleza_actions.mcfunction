title @a times 10t 60t 20t

title @a subtitle {"text":""}

title @a title {"text":"Everyone drinks","color":"gold","bold":true}

execute as @a at @s run playsound minecraft:entity.player.levelup player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" found the first Nether Fortress. Everyone drinks!","color":"dark_red","bold":false}]

scoreboard players set $global fortaleza 0
