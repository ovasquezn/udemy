//const arreglo = new Array(); // Forma antigua de crear un arreglo
//const arreglo = new Array(10); // Arreglo con 10 posiciones vacías

const arreglo = [1,2,3]; // Forma moderna y recomendada de crear un arreglo
// arreglo.push(1); // Agregando un elemento al final del arreglo
// arreglo.push(2); // Agregando otro elemento al final del arreglo
// arreglo.push(3); // Agregando otro elemento al final del arreglo
// arreglo.push(4); // Agregando otro elemento al final del arreglo

let arreglo2 = [...arreglo, 4]; // Creando un nuevo arreglo copiando los elementos del arreglo original y agregando un nuevo elemento
console.log(arreglo); // Mostrando el arreglo con elementos
console.log(arreglo2); // Mostrando el nuevo arreglo con elementos

const arreglo3 = arreglo2.map(function(numero){
    return numero * 2;
}); // Creando un nuevo arreglo multiplicando cada elemento por 2

console.log(arreglo3); // Mostrando el nuevo arreglo con elementos multiplicados por 2
