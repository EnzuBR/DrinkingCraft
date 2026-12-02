title @s times 10t 60t 20t

title @s subtitle {"text":""}

title @s title {"text":"Dá um shot","color":"gold","bold":true}

playsound minecraft:entity.wither.ambient player @s ~ ~ ~ 1 1

# Sorteia uma das 3 versoes da mensagem do chat
execute store result score $msg variacao run random value 1..3
execute if score $msg variacao matches 1 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" entrou pela primeira vez. Shot de boas-vindas!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 2 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" chegou agora no servidor. Pra entrar no clima, dá um shot!","color":"dark_aqua","bold":false}]
execute if score $msg variacao matches 3 run tellraw @a [{"text":"<DrinkingCraft> ","color":"gold","bold":true},{"selector":"@s","color":"dark_aqua","bold":false},{"text":" acabou de spawnar. Primeira regra da casa: dá um shot!","color":"dark_aqua","bold":false}]

tag @s add init
