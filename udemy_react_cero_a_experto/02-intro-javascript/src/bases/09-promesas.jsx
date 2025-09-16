
// Una promesa es un objeto que representa la eventual finalización (o falla) de una operación asíncrona.
// Las promesas son una forma de manejar operaciones asíncronas en JavaScript, permitiendo que el código continúe ejecutándose mientras espera que se complete una tarea.

// Ejemplo de una promesa
// En este ejemplo, creamos una promesa que se resuelve después de 2 segundos con un valor.
// Si el valor es mayor que 5, la promesa se resuelve; de lo contrario, se rechaza.
const promesa = new Promise( (resolve,reject) => {
    setTimeout(() => {
        const value = 3;
        if (value > 5) {
            resolve(value);
        } else {
            reject('El valor es menor o igual a 5');
        }
    }, 2000);
});

// Ejemplo de uso de la promesa
// La promesa se resuelve o se rechaza después de 2 segundos.
// Puedes usar .then() para manejar el caso de éxito y .catch() para manejar el caso de error.
promesa.then((value) => {
    console.log('Terminó la promesa con el valor:', value);
}).catch((error) => {
    console.error('Terminó la promesa con el error:', error);
});
