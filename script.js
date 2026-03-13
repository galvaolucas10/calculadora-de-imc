const peso = document.getElementById("peso")
const altura = document.getElementById("altura")
const resultado = document.getElementById("resultado")

const button = document.getElementById("button")

function calculadoraImc(){
    const p = Number(peso.value)
    const a = Number(altura.value)

    const imc = p / Math.pow(a, 2) 

    let classificado

    if(imc < 18.5){
        classificado = " abaixo do peso"
    }else if(imc <= 25){
        classificado = " peso normal"
    }else{
        classificado = " acima do peso"
    }

    resultado.innerHTML = "IMC: " + imc.toFixed(2) + " - " + classificado

}

button.addEventListener("click", calculadoraImc)