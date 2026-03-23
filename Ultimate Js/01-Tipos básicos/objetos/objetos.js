//personaje de tv
let nombre = "Tanjiro";
let anime = "Demon slayer";
let edad = 16;

let personaje = {
    nombre:"Tanjiro",
    anime:"Demon slayer",
    edad: 16,
};
console.log(personaje);
console.log(personaje.nombre);//se usa para acceder a una sola prpiedad
console.log(personaje['anime']);//se usa para acceder a una sola propiedad pero usando llaves de caja y con formato stirng

//para modificar una propiedad de un objeto utilizamos lo siguiente
personaje.edad = 13; // se usa si se sabe el nombre de la prpiedad a modificar y esta es la que mayormente se usa

let llave = 'edad';
personaje['edad'] = 16; // se usa si no se conoce el nomwbre de la propiedad y si se va a iterar con todas las prpiedades de un objeto

//para eliminar propiedades del objeto utilizamos lo siguiente
delete personaje.anime;
console.log(personaje);
