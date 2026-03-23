/**
 * Ejercicio 4
 * 
 * escribe un algoritmo que solo nos imprima los numeros impares del 0 al 10
 */

for (let i = 0; i <= 10; i++) {
    if (i % 2 !== 0) {
        console.log('impar: ' + i); /**Esto imprimirá los números impares del 0 al 10, es decir, 1, 3, 5, 7 y 9. 
        El operador módulo (%) se utiliza para verificar si el número es impar, ya que un número impar 
        tendrá un residuo diferente de cero cuando se divida por 2. */
    }
}

//version con while

let i = 0;
while (i <= 10) {
    if (i % 2 !== 0) {
        console.log('impar: ' + i); /**Esto imprimirá los números impares del 0 al 10, es decir, 1, 3, 5, 7 y 9. 
        El operador módulo (%) se utiliza para verificar si el número es impar, ya que un número impar 
        tendrá un residuo diferente de cero cuando se divida por 2. */
    }
    i++;
}