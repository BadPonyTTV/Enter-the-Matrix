//short-circuit

//falso
//false
//0
//""
//null
//undefined
//NaN
let nombre = 'juan';
let username = nombre || 'No tiene nombre';
console.log(username); // juan

function fn1() {
    console.log('soy funcion 1');
    return false;
}

function fn2() {
    console.log('soy funcion 2');
    return true;
}

let resultado = fn1() && fn2();