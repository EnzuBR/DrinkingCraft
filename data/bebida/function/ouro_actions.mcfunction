title @s times 10t 60t 20t

title @s subtitle {"text":"Pra dar um gole","color":"white","bold":false}

title @s title {"text":"Escolhe a vítima","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 4 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..4
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" achou ouro 24 quilates e escolhe quem bebe!","color":"yellow","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" achou a mina de ouro. Escolhe quem bebe!","color":"yellow","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" minerou ouro e os piglins aprovam. Escolhe quem bebe!","color":"yellow","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"yellow","bold":false},{"text":" tá podendo: achou ouro e escolhe quem bebe!","color":"yellow","bold":false}]
