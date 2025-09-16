const persona_vacia = {
};

const persona = {
    nombre: "Nombre",
    edad: 20,
    ciudad: "Santiago",
    coordenadas:{
        lat: 111,
        lng: 222
    }
};

console.log(persona_vacia); // Esto es un objeto vacio
console.log(persona); // Esto es un objeto con propiedades

// Acceder a las propiedades del objeto
console.log(persona.nombre); // Accediendo a la propiedad 'nombre'
console.table(persona); // Mostrando el objeto en formato tabla
console.log(persona["edad"]); // Accediendo a la propiedad 'edad' usando notación de corchetes

const persona2 = persona; // persona2 referencia al mismo objeto que persona

persona2.nombre = "Otro Nombre"; // Modificando la propiedad 'nombre' a través de persona2

console.log(persona.nombre); // Mostrando el nombre modificado a través de persona
console.log(persona2.nombre); // Mostrando el nombre modificado a través de persona2

// Agregar una nueva propiedad al objeto
persona.pais = "Chile";

console.table(persona); // Mostrando el objeto actualizado en formato tabla

const persona3 = {...persona}; // Creando una copia superficial del objeto persona
persona3.nombre = "Tercer Nombre"; // Modificando la propiedad 'nombre' en persona3

console.log(persona.nombre);