title @s times 10t 60t 20t

title @s subtitle {"text":"Pra dar um gole","color":"white","bold":false}

title @s title {"text":"Escolhe a vítima","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 3 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..3
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"green","bold":false},{"text":" achou uma esmeralda brilhosa e escolhe quem bebe!","color":"green","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"green","bold":false},{"text":" achou esmeralda e os villagers já tão de olho. Escolhe quem bebe!","color":"green","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"green","bold":false},{"text":" achou esmeralda, o minério mais raro do Overworld. Escolhe quem bebe!","color":"green","bold":false}]
