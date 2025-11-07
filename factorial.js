/* Factorial */
let resultado = document.getElementById("resultado");

let n = prompt("Ingresa un número");

if (n >= 0){
    let f = 1;
    for (let i = 1; i<=n ; i++){
        f = f*i;
    }
    resultado.innerText = "El factorial de " + n + " es " + f;
}else{
    resultado.innerText = "El valor ingresado no es un número ";
}

