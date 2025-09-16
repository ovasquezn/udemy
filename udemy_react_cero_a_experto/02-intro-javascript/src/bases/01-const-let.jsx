// Variables y constantes

const nombre = "Orlando"; // Variable constante
let edad = 30; // Variable que puede cambiar
//let edad = 31; // Reasignación de la variable edad, pero no se puede redeclarar
// edad = 31; // Reasignación de la variable edad

// Imprimir en consola
console.log("Nombre:", nombre);
console.log("Edad:", edad);

if (true) {
  let edad = 31; // Nueva variable edad dentro del bloque
  // Esta edad es diferente a la edad fuera del bloque
  console.log("Edad actualizada:", edad);
}

// Imprimir la edad fuera del bloque
console.log("Edad fuera del bloque:", edad); // Imprime la edad original, no la del bloque