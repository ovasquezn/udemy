
// Funciones in JavaScript
// Una función es un bloque de código diseñado para realizar una tarea específica.
// Las funciones pueden recibir parámetros y devolver valores.

// Definición de una función
// La sintaxis básica para definir una función es la siguiente:
function  saludar(nombre) {
  return `Hola ${nombre}`;
}

// También se pueden definir funciones de diferentes maneras:
// Expresión de función
// Una expresión de función es una función que se define dentro de una expresión y no tiene un nombre.
// Se puede asignar a una variable o pasar como argumento a otra función.
const saludarExpresion = function(nombre) {
    return `Hola ${nombre}`;
}

// Función flecha
// Las funciones flecha son una forma más concisa de escribir funciones en JavaScript.
// Se introdujeron en ECMAScript 6 (ES6) y tienen una sintaxis más corta.
const saludarFlecha = (nombre) => `Hola ${nombre}`;

console.log(saludar("Mundo"));

// Ejemplo de una función que recibe un objeto como parámetro
const getUsuarioActivo = (nombre) => ({
        uid: 'ABC123',
        username: nombre
    })
console.log(getUsuarioActivo("usuario123"));