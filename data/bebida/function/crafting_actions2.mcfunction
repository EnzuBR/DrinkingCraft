title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Toma un trago","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 3 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..3
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" tardó bastante en conseguir una mesa de crafteo. ¡Le toca beber para compensar!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" por fin consiguió una mesa de crafteo. Más vale tarde que nunca: ¡toma un trago!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" llegó tarde a la era de la mesa de crafteo. ¡Un trago para ponerse al día!","color":"dark_aqua","bold":false}]
