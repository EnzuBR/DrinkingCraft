title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Take a sip","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 3 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..3
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"light_purple","bold":false},{"text":" got unlucky mining obsidian. Take a sip!","color":"light_purple","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"light_purple","bold":false},{"text":" mined obsidian and it cost them. Take a sip!","color":"light_purple","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"light_purple","bold":false},{"text":" took so long mining obsidian they got thirsty. Take a sip!","color":"light_purple","bold":false}]
