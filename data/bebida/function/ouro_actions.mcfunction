title @s times 10t 60t 20t

title @s subtitle {"text":"Que tome un trago","color":"white","bold":false}

title @s title {"text":"Elige a tu víctima","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 4 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..4
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" encontró oro de 24 quilates. ¡Le toca elegir quién bebe!","color":"yellow","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" dio con una mina de oro. ¡Que elija quién bebe!","color":"yellow","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" minó oro y los piglins lo aprueban. ¡Le toca elegir quién bebe!","color":"yellow","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" ahora brilla con tanto oro. ¡Que elija quién bebe!","color":"yellow","bold":false}]
