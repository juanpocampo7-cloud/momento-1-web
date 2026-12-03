//Control Parqueadero. Juan Pablo Carvajal Ocampo

const USUARIO_PARQUEO = "PabloCampo007";
const CONTRASENIA_USUARIO = "Buggatti2403";
const LIMITE_INTENTOS = 3;
const CAPACIDAD_MAXIMA_PARQUEO = 250;
const VALOR_DIA = 20000;
const VALOR_HORA = 2500;
let CUPOS_DISPONIBLES = 37;

function InicioSesion () {

    for ( let intento = 0; intento < LIMITE_INTENTOS; intento++){

         let usuario_ingresado = prompt("Digite su usuario");
    let contrasena_ingresada = prompt("Digite la contraseña");
    
     console.log(usuario_ingresado);
    console.log(contrasena_ingresada);

    if(usuario_ingresado===USUARIO_PARQUEO && contrasena_ingresada===CONTRASENIA_USUARIO){
        console.log(`!Bienvenido Pablo¡`);
        return true;
    }else {
        let intentos_restantes = LIMITE_INTENTOS - (intento + 1);

        console.log(`Error, intente de nuevo`);
        console.log(`Te quedan ${intentos_restantes} intentos restantes`);

         }
            
         } 
         console.log(`Limite de intentos excedido`);
            return false;
    
}

function EjecutarOpciones (){
    let opcion;

    do { opcion = prompt(`Bienvenido, que quieres hacer?\n`+
        
                      `1. Consultar cupos disponibles\n`+
                      `2. Consultar valor por hora\n`+
                      `3. Consultar valor del dia\n`+
                      `4. Registrar vehiculo\n`+
                      `5. Salir` );

        switch(opcion){
            case `1`: console.log(`Hay ${CUPOS_DISPONIBLES} cupos disponibles`);
            let ocupados = CalcularCuposOcupados (CAPACIDAD_MAXIMA_PARQUEO,CUPOS_DISPONIBLES);
            console.log(`Hay ${ocupados} espacios ocupados`);
            let IngresoHora = calculoIngresoHora (ocupados,VALOR_HORA);
            console.log(`Ingreso estimado por hora : ${IngresoHora}`);
            break;
            case `2`: console.log(`El valor por hora es: ${VALOR_HORA}`);
            break;
            case `3`: console.log(`El valor del dia es: ${VALOR_DIA}`);
            break;
            case `4`: 
            if(CUPOS_DISPONIBLES > 0){
                CUPOS_DISPONIBLES--;
                console.log(`Vehiculo registrado! quedan ${CUPOS_DISPONIBLES} cupos disponibles`);
            }else{
                console.log(`No hay cupos disponibles. Parqueo fuletiado`);
            }
            break;
            case`5`: console.log(`Hasta luego!`);
            break;
            default:console.log(`Opción no válida`);

        }
           
    } while (opcion !==`5`);

}

const CalcularCuposOcupados = (CAPACIDAD_MAXIMA_PARQUEO,CUPOS_DISPONIBLES) => {
    return CAPACIDAD_MAXIMA_PARQUEO - CUPOS_DISPONIBLES;
}

const calculoIngresoHora = (ocupados,VALOR_HORA) => {
    return ocupados * VALOR_HORA;
}

function EjecutarMenu (){

    if(InicioSesion()) {
        EjecutarOpciones();
    }else{
        return false;
    }
} 
EjecutarMenu();