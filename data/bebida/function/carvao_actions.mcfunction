title @s times 10t 60t 20t

title @s subtitle {"text":"They take a sip","color":"white","bold":false}

title @s title {"text":"Pick your victim","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 4 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..4
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"gray","bold":false},{"text":" got lucky with coal (yes, coal) and gets to pick who drinks!","color":"gray","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"gray","bold":false},{"text":" didn't need diamonds, coal did the job. They pick who drinks!","color":"gray","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"gray","bold":false},{"text":" squeezed some luck out of coal. They pick who drinks!","color":"gray","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"gray","bold":false},{"text":" mined coal. Not glamorous, but it pays off: they pick who drinks!","color":"gray","bold":false}]
