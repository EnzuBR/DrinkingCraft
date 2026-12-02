title @s times 10t 60t 20t

title @s subtitle {"text":"They take a sip","color":"white","bold":false}

title @s title {"text":"Pick your victim","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 4 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..4
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" mined some lucky iron and gets to pick who drinks!","color":"white","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" mined the winning iron ore. They pick who drinks!","color":"white","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" mined iron and earned the right to pick who drinks!","color":"white","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"white","bold":false},{"text":" mined iron and RNG was on their side. They pick who drinks!","color":"white","bold":false}]
