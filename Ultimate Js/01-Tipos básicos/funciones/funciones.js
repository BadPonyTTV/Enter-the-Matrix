function saludar(params) { //cuando hacemos uso de la palabra f@nction, la palabara que este a su derecha se tomara como nombre de la misma
    console.log('Hola mundo');
}

saludar();//para ejecutar el codigo dentro de las llaves de nuestro f@nction, basta con escribir su nombre

//para realizar tareas, calcular valores por ejemplo

function suma(params) {
    return 2 + 2; //*la palabra ret@rn nos permite reutilizar codigo que estan dentro de nuestras funciones las cuales van a
    // poder calcular algo para despues devolver el valor que calcularon y poder utilizarlo en algun momento*/
}

//para ejecutar el ret@rn dentro de nuestras funciones realizamos lo siguiente
let resultado = suma();
console.log(resultado);
//console.log(suma()); esta tambien es otra manera valida para hacerlo