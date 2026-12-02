title @s times 10t 60t 20t

title @s subtitle {"text":"They take a shot","color":"white","bold":false}

title @s title {"text":"Pick your victim","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_purple","bold":false},{"text":" grabbed the first Elytra and gets to pick who takes a shot!","color":"dark_purple","bold":false}]

scoreboard players set $global elytra_first 0
