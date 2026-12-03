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

