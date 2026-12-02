title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Toma un trago","color":"gold","bold":true}

playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~ 1 1

# Sorteia uma das 5 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..5
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" lleva 10 minutos sin morir. Demasiada tranquilidad, ¡le toca beber!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" no muere desde hace 10 minutos. Esto es sospechoso. ¡Toma un trago!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" sobrevivió otros 10 minutos. ¡Un trago para celebrar!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 4 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" está jugando demasiado a lo seguro. ¡Toma un trago!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 5 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" pasó 10 minutos sin morir, ¿y el vaso sigue lleno? ¡Toma un trago!","color":"dark_aqua","bold":false}]

scoreboard players reset @s sem_morrer
