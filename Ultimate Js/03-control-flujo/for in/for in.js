let user = {
    id: 1,
    name: "John",
    age: 30
};

for (let prop in user) {
    console.log(prop + ": " + user[prop]); // El bloque de código dentro del for se ejecutará 3 veces, mostrando cada propiedad y su valor del objeto user.
}

let users = ['jhon', 'maria', 'pedro'];
for (let index in users) {
    console.log(index + ": " + users[index]); // El bloque de código dentro del for se ejecutará 3 veces, mostrando el índice y el valor de cada elemento en el array users.
}

// El bucle for...in se utiliza para iterar sobre las propiedades enumerables de un objeto, mientras que el bucle for...of se utiliza para iterar sobre los valores de un objeto iterable, como un array.
//si vas acceder a un array es mejor usar for of, si vas a acceder a un objeto es mejor usar for in.