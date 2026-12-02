title @s times 10t 60t 20t

title @s subtitle {"text":"They take a sip","color":"white","bold":false}

title @s title {"text":"Pick your victim","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 3 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..3
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"green","bold":false},{"text":" found a shiny emerald and gets to pick who drinks!","color":"green","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"green","bold":false},{"text":" found an emerald and the villagers are already staring. They pick who drinks!","color":"green","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"green","bold":false},{"text":" found emerald ore, the rarest in the Overworld. They pick who drinks!","color":"green","bold":false}]
