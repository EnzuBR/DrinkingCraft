title @a times 10t 60t 20t

title @a subtitle [{"text":"Except ","color":"white","bold":false},{"selector":"@s","color":"white","bold":false}]

title @s subtitle {"text":"Except you","color":"white","bold":false}

title @a title {"text":"Round of shots","color":"gold","bold":true}

execute as @a at @s run playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"blue","bold":false},{"text":" took down the Warden like a legend. Round of shots for everyone except ","color":"blue","bold":false},{"selector":"@s","color":"blue","bold":false},{"text":"!","color":"blue","bold":false}]

scoreboard players set $global warden 0
