let i = 0;
while (i < 10) {
    if (i % 2 === 0) {
        console.log('par: ', i);
    }
    i++;
}

// el ciclo se ejecuta mientras la condicion sea verdadera, entonces si queremos que el ciclo se ejecute al menos una vez, podemos usar el do while

do {
    if (i % 2 === 0) {
        console.log('par: ', i);
    }
    i++;
} while (i < 10);