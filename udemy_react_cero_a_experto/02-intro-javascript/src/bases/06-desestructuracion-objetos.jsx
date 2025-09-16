// Desestrucuración de objetos
// La desestructuración es una expresión de JavaScript que permite desempaquetar valores de arreglos o propiedades de objetos en variables distintas.
// Esto facilita el acceso a los valores sin necesidad de acceder a cada propiedad individualmente.

const usuario = {
    uid: 'ABC123',
    username: 'usuario123',
    email: 'usuario123@example.com',
    latlng: {
        lat: 123,
        lng: 456
    }
};

// Desestructuración del objeto
const { uid, username, email } = usuario;

console.log(uid);      // 'ABC123'
console.log(username); // 'usuario123'
console.log(email);    // 'usuario123@example.com'

const retornaUsuario = ({ uid, username, email }) => {
    console.log(uid, username, email);
}
retornaUsuario(usuario);

const { latlng: { lat, lng } } = usuario;
console.log(lat, lng); // 123 456

// Desestructuración de arreglos
const arr = [1, 2, 3, 4, 5];

// Desestructuración del arreglo
const [a, b, c] = arr;

console.log(a); // 1
console.log(b); // 2
console.log(c); // 3