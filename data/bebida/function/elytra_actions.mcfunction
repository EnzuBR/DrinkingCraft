title @s times 10t 60t 20t

title @s subtitle {"text":"Pra dar um shot","color":"white","bold":false}

title @s title {"text":"Escolhe a vítima","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_purple","bold":false},{"text":" pegou a primeira Elytra e escolhe quem dá um shot!","color":"dark_purple","bold":false}]

scoreboard players set $global elytra_first 0
