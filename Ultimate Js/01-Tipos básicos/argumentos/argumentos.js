function suma(a, b/**dentro de estos parentesis podemos pasar parametros para ser utilizados dospues dentro de nuestras funciones*/) {
    console.log(arguments);//se utiliza @rguments para referenciar todos los valores dentro de la funcion sum@, pero esta no es la forma recomendada
    return a/**el parametro anterior pasa a compaortarse como una variable dentro de nuestra funcion */ + b;
}

let resultado = suma(5, 6, 1, 2, 3);
console.log(resultado);
/*con esto hacemos nuestras funciones mas felxibles y que podamos reutilizar la logica de una manera mucho mas eficiente
para el calculo de resultados*/
console.log(typeof suma);

