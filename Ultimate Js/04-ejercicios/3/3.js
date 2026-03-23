/**
 * Ejercicio 3
 * construir una funcion que nos pyermita obtener un elemento por su indice, por lo tanto tenemos que pasarle el array
 * y el indice.
 */

function getbyIdx(arr, idx) {
    if (idx >= 0 && idx < arr.length) {
        return arr[idx];
    } else {
        return "Índice fuera de rango";
    }
    
}

let resultado = getbyIdx([1, 2], 1);/**se valida que indice no sea menor que 0 
ni mayor o igual que la longitud del array */
console.log(resultado);