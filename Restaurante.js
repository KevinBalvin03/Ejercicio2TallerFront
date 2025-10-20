alert('Bienvenido a nuestro restaurante la buena mesa');
let menuSopas = [
    ['Sancocho', 30000],
    ['Ajiaco', 30000],
    ['Frijoles', 35000],
]

let menuSecos = [
    ['Arroz con pollo', 30000],
    ['Bandeja paisa', 30000],
    ['Arroz con camarones', 35000],
]

let menuBebidas = [
    ['Claro', 4000],
    ['Guarapo', 3000],
    ['Cerveza', 5000],

]

let pedido = [];

let cliente = prompt('Por favor ingrese el nombre del cliente');

let opcion;

let tieneSopa = false;
let tieneSeco = false;
let tieneBebiba = false;

do {
    opcion = parseInt(prompt('Hola ' + cliente + " 🍽️\n\n" +
        "Seleccione una opción:\n" +
        "1) Ver menú\n" +
        "2) Tomar pedido\n" +
        "3) Mostrar pedido para confirmar\n" +
        "4) Calcular el costo total de la cuenta\n" +
        "5) Salir"));

    switch (opcion) {
        case 1:
            alert('MENUS DISPONIBLES DEL RESTAURANTE\n\n' +
                'Sopas:\n' + mostrarMenu(menuSopas) + '\n' +
                'Secos:\n' + mostrarMenu(menuSecos) + '\n' +
                'Bebidas:\n' + mostrarMenu(menuBebidas));
            break;
        case 2:
            let opcionPedido;
            let menuSeleccionado;
            do {
                menuSeleccionado = parseInt(prompt('¿Qué tipo de menú deseas?\n\n' +
                    '1) Sopas\n' +
                    '2) Secos\n' +
                    '3) Bebidas\n' +
                    '4) Volver al menú principal'));
                switch (menuSeleccionado) {
                    case 1:
                        if (tieneSopa == false) {
                            opcionPedido = parseInt(prompt('Has seleccionado el menú de sopas \n ' + mostrarMenu(menuSopas) + '\nSeleccione un numero de sopa:'));
                            agregarAlPedido(menuSopas, opcionPedido);
                            tieneSopa = true;
                        } else {
                            alert("Ya tienes una sopa agregada al menu")
                        }
                        break;
                    case 2:
                        if (tieneSeco == false) {
                            opcionPedido = parseInt(prompt('Has seleccionado el menú secos \n ' + mostrarMenu(menuSecos) + '\nSeleccione un numero de seco:'));
                            agregarAlPedido(menuSecos, opcionPedido);
                            tieneSeco = true;
                        } else {
                            alert("Ya tienes un plato fuerte agregado al menu")
                        }
                        break;
                    case 3:
                        if (tieneBebiba == false) {
                            opcionPedido = parseInt(prompt('Has seleccionado el menú de bebidas \n ' + mostrarMenu(menuBebidas) + '\nSeleccione un numero de bebida:'));
                            agregarAlPedido(menuBebidas, opcionPedido);
                            tieneBebiba = true;
                        } else {
                            alert("Ya tienes una bebida agregada al menu")
                        }
                        break;
                }
            } while (menuSeleccionado !== 4);
            break;
        case 3:
            let aceptar = prompt(`Hola ${cliente}, tu pedido actual es:\n` + mostrarPedido(pedido) + "\nEscribe Aceptar/Cancelar para continuar.");
            if (aceptar.toLowerCase() === 'aceptar') {
                alert('Orden aceptada');
            } else if (aceptar.toLowerCase() === 'cancelar') {
                alert('Orden cancelada');
                pedido = [];
            } else {
                alert('Opción no válida');
            }
            break;
        case 4:
            let total = 0;
            for (let i = 0; i < pedido.length; i++) {
                total += pedido[i][1];
            }
            alert(`El total de la cuenta es: $${total}` + '\nque corresponde a su pedido: \n'
                + mostrarPedido(pedido));
            break;
        default:
            alert("Gracias vuelva pronto");
    }

} while (opcion !== 5);

function mostrarMenu(menu) {
    let mensaje = "";
    for (let i = 0; i < menu.length; i++) {
        mensaje += `${i + 1}) ${menu[i][0]} - $${menu[i][1]}\n`;
    }
    return mensaje;
}

function mostrarPedido(pedido) {
    if (pedido.length > 0) {
        let mensajePedido = "";
        for (let i = 0; i < pedido.length; i++) {
            mensajePedido += `${i + 1}) ${pedido[i][0]} - $${pedido[i][1]}\n`;
        }
        return mensajePedido;
    } else {
        return "No has realizado ningún pedido aún.";
    }
}

function agregarAlPedido(menu, opcion) {
    if (opcion > 0 && opcion <= menu.length) {
        pedido.push(menu[opcion - 1]);
        alert(`${menu[opcion - 1][0]} ha sido agregado a tu pedido.`);
    } else {
        alert('Opción no válida');
    }
}