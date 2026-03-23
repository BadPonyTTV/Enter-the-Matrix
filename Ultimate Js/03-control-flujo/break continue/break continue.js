let i = 0;
while (i < 6) {
    i++;
    if (i === 2) {
        continue; // Salta el número 2  y continúa con la siguiente iteración del bucle.
    }
    if (i === 4) {
        break; // Sale del bucle cuando i es igual a 4.
    }
    console.log(i); // El bloque de código dentro del while se ejecutará 6 veces, mostrando los números del 1 al 6, excepto el número 2.
}

// lo que acabamos de ver pude ser aplicado a cualquier tipo de bucle, como el for o el for of, por ejemplo:

for (let j = 0; j < 10; j++) {
    if (j === 2) {
        continue; // Salta el número 2  y continúa con la siguiente iteración del bucle.
    }
    if (j === 4) {
        break; // Sale del bucle cuando j es igual a 4.
    }
    console.log(j); // El bloque de código dentro del for se ejecutará 10 veces, mostrando los números del 0 al 9, excepto el número 2.
}
