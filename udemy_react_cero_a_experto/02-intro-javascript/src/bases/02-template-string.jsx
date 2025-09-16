const nombre = "Nombre"; // Variable constante
const apellido = "Apellido"; // Variable constante"

const nombreCompleto = `${nombre} ${apellido}`; // Template string

console.log(nombreCompleto); // Imprime "Nombre Apellido"

function getSaludo(nombre) {
  return "Hola " + nombre; // Concatenación de strings
}

console.log(`Este es un texto: ${getSaludo(nombre)}`); // Uso de template string con función