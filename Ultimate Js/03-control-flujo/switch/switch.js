let action = 'actualizar'; // Puedes cambiar el valor de action a 'listar', 'crear' o cualquier otro valor para probar los diferentes casos del switch.

switch (action) {
    case 'listar':
        console.log('Listando elementos...');
        break; // El bloque de código dentro del case 'listar' se ejecutará, mostrando el mensaje "Listando elementos...". Luego, el break evitará que se ejecuten los siguientes casos.
    case 'crear':
        console.log('Creando elemento...');
        break; // El bloque de código dentro del case 'crear' se ejecutará, mostrando el mensaje "Creando elemento...". Luego, el break evitará que se ejecuten los siguientes casos.
    default:
        console.log('Acción no reconocida.'); // Si la variable action no coincide con ninguno de los casos anteriores, se ejecutará el bloque de código dentro del default, mostrando el mensaje "Acción no reconocida.".
}
// El bloque de código dentro del switch se ejecutará dependiendo del valor de la variable action. Si action es 'listar', se mostrará "Listando elementos...". Si action es 'crear', se mostrará "Creando elemento...". Si action tiene cualquier otro valor, se mostrará "Acción no reconocida.".