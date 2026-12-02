title @s times 10t 60t 20t

title @s subtitle {"text":"Pra dar um shot","color":"white","bold":false}

title @s title {"text":"Escolhe a vítima","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_red","bold":false},{"text":" matou um Ghast com a própria bola de fogo e escolhe quem dá um shot!","color":"dark_red","bold":false}]

scoreboard players set $global return 0
