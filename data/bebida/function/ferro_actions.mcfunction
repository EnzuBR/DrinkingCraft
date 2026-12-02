title @s times 10t 60t 20t

title @s subtitle {"text":"Pra dar um gole","color":"white","bold":false}

title @s title {"text":"Escolhe a vítima","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 4 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..4
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" minerou um ferro da sorte e escolhe quem bebe!","color":"white","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" achou o ferro premiado. Escolhe quem bebe!","color":"white","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" minerou ferro e ganhou o direito de escolher quem bebe!","color":"white","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" tirou a sorte grande no ferro. Escolhe quem bebe!","color":"white","bold":false}]
