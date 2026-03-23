function nombreResolucion(ancho, alto) {
    if (ancho >= 7680 && alto >= 4320) {
        return "8K";
    } else if (ancho >= 3840 && alto >= 2160) {
        return "4K";
    } else if (ancho >= 2560 && alto >= 1440) {
        return "QHD";
    } else if (ancho >= 1920 && alto >= 1080) {
        return "FHD";
    } else if (ancho >= 1280 && alto >= 720) {
        return "HD";
}  else {
        return "Resolución no reconocida";
    }
}

let nombre = nombreResolucion(1366, 768);
console.log(nombre); /**Esto imprime el nombre de la resolución correspondiente a las dimensiones proporcionadas. 
En este caso, se imprimirá "HD" porque las dimensiones 1366x768 cumplen con los requisitos para ser considerada una resolución HD. */