title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Take a sip","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 3 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..3
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" is only now getting a Crafting Table. Take a sip to make up for it!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" finally got a Crafting Table. Better late than never, take a sip!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" showed up late to the Crafting Table era. Take a sip to catch up!","color":"dark_aqua","bold":false}]
