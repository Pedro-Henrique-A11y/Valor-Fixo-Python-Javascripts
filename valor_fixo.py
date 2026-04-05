# Fazer um algoritmo para verificar se um número inteiro informado pelo usuário, 
#está na faixa entre 1 e 9, emitindo uma mensagem “Valor na Faixa”. Se o número 
#for menor que 1 e maior que 9, emitir uma mensagem “Valor Fora da Faixa” #

numero = (int(input("Digite um número inteiro: ")))
if numero >= 1 and numero <= 9:
    print("Valor na Faixa")
else:
    print("Valor fora da Faixa")
    