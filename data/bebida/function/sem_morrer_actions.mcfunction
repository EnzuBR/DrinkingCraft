title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Take a sip","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 5 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..5
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" survived 10 minutes without dying. Getting too comfortable? Take a sip!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" hasn't died in 10 minutes. Suspicious. Take a sip!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" survived another 10 minutes. Take a sip to celebrate!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" is playing it too safe. 10 minutes alive, take a sip!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 5 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" has been alive for 10 minutes and their glass is still full? Take a sip!","color":"dark_aqua","bold":false}]

scoreboard players reset @s sem_morrer
