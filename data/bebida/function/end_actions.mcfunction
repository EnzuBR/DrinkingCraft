title @a times 10t 60t 20t

title @a subtitle {"text":""}

title @a title {"text":"Round of shots","color":"gold","bold":true}

execute as @a at @s run playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"text":"We made it to the End! Round of shots for everyone!","color":"dark_purple","bold":false}]

scoreboard players set $global end 0
