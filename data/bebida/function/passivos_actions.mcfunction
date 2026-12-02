title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Take a sip","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 4 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..4
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" killed a harmless mob. Drink, you monster!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" killed a defenseless critter. Take a sip and think about what you did!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" killed a mob that did nothing wrong. So cruel. Take a sip!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" became the terror of passive mobs. Take a sip!","color":"dark_aqua","bold":false}]
