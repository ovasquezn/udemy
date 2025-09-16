// Desestructuracion de arreglos

const numeros = [10, 20, 30, 40, 50];

// Desestructuración del arreglo
const [primerNumero, segundoNumero, ...resto] = numeros;

console.log(primerNumero);  // 10
console.log(segundoNumero); // 20
console.log(resto);         // [30, 40, 50]

// Ejemplo práctico: Simulación de un hook useState
const useState = (valor) => {
    return [valor, () => { console.log('Hola Mundo') }];
};

const [nombre, setNombre] = useState('Goku');

console.log(nombre); // 'Goku'
setNombre();        // 'Hola Mundo'