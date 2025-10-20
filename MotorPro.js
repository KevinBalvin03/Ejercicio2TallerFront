alert("Bienvenido al taller de Mecanica Motor Pro")
let cliente = prompt(`Ingresa tu nombre`)
let placa = prompt(`Ingresa la placa de tu vehiculo`)

let opcionMenuPrincipal;
let servicios = [
    ["Cambio de Aceite", 50],
    ["Alineacion y Balanceo" , 30],
    ["Servicio de Frenos y Revision General" , 80]
];

let serviciosPedidos = [];

do {

    opcionMenuPrincipal = parseInt(prompt(`Menu principal\n
    1) Ver lista de servicios
    2) Tomar servicios solicitado
    3) Mostrar servicios para confirmar
    4) Calcular el costo total de la cuenta 
    5) Salir \n
    Seleccione el numero de opcion`));

    switch (opcionMenuPrincipal) {

        case 1:
            alert(mostrarMenuServicios());
            break;
        case 2:
            let opcionServicios;
            do{
            opcionServicios = parseInt(prompt(mostrarMenuServicios() + "\n  Servicio #4: Atras \n\nSeleccione en numero de servicio que desea"));
            agregarServicio(opcionServicios);
            }while(opcionServicios !==4)
            break;
        case 3:
            let respuestaCliente =  prompt(`${cliente}, solicitas los servicios:\n ` + mostrarServiciosPedidos() + "\n Digita Aceptar/Cancelar para continuar");
            if(respuestaCliente.toLowerCase() === "aceptar"){
                alert("Servicios confirmados");
            }else if(respuestaCliente.toLowerCase() === "cancelar"){
                alert("Servicios cancelados");
                serviciosPedidos = [];
            }else{
                alert("Opcion no valida");
            }
            break;
        case 4:
            alert(`Cliente ${cliente}, sus servicios solicitados son: \n` + mostrarServiciosPedidos() + `\n Por un costo total de: ` + sumarTotal(serviciosPedidos));
            break;

        case 5:
            alert("Saliendo del programa");


    }
} while (opcionMenuPrincipal !== 5)


function mostrarMenuServicios() {
    let mensaje =`Lista de servicios\n  Servicio #1: Cambio de aceite - $50\n  Servicio #2: Alineación y balanceo - $30\n  Servicio #3: Frenos y revisión general - $80`
    return mensaje;
}

function agregarServicio(servicio){
    if(servicio>0 && servicio <= servicios.length){
    serviciosPedidos.push(servicios[servicio-1]);
    alert(`${servicios[servicio - 1][0]} ha sido agregado a tu pedido.`);
    }
}

function mostrarServiciosPedidos(){
    let mensaje= "\n";
    for (let i = 0; i < serviciosPedidos.length; i++) {
        mensaje += " Servicio " + [i+1] + ": " + serviciosPedidos[i][0] + ", con un costo de: " + serviciosPedidos[i][1] + "\n"
    }
    return mensaje;
}

function sumarTotal(serviciosPedidos){
    let sumaTotal = 0;

    for (let i = 0; i < serviciosPedidos.length; i++) {
        sumaTotal += serviciosPedidos[i][1];
    }

    return sumaTotal;
}