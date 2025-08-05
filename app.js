//Esto de la parte es lo mismo de abajo solo que abajo se generalizo para simplificar el código.
/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10';

*/

let numeroSecreto = 0;
let intentos = 0;
let listasNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto){

let elementoHTML = document.querySelector(elemento);
       elementoHTML.innerHTML = (texto);
       return;

}

function verificarIntento() {

       let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
       
       if(numeroDeUsuario === numeroSecreto){

              asignarTextoElemento('p',`Acertaste el Número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}.`);

              document.getElementById('reiniciar').removeAttribute('disabled');

       }else{
              //El Usuario No Acerto.
              if(numeroDeUsuario > numeroSecreto){
                     asignarTextoElemento('p','El Número Secreto es Menor.')
              }else{
                     asignarTextoElemento('p','El Número Secreto es Mayor.')
              }
              intentos ++;
              limpiarCaja();
       }
       return;
}

function limpiarCaja() {
       
       //De esta forma obtengo el valor de la variable.
       document.querySelector('#valorUsuario').value = '';
       

}

function generarNumeroSecreto() {

       //Math.floor me redondea el numero, solo me deja los enteros, Math.random genera un numero aleatorio.
       //*numero maximo significa que me va a generar numeros del 0 al 10 y el ponerle +1 es para que inicie desde el 1.
       let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
       //Si ya sorteamos todos los numeros.
       if (listasNumerosSorteados.length == numeroMaximo){

              asignarTextoElemento ('p', `Gracias por jugar, Se agotaron todos los intentos.`);

       }else{

          //Si el numero generado esta incluido en la lista hacemos una operación sino la otra.
       if (listasNumerosSorteados.includes(numeroGenerado)){
              return generarNumeroSecreto();
       }else{
              listasNumerosSorteados.push(numeroGenerado);
              return numeroGenerado;
       }    

       }

       
       
}

function condicionesIniciales() {

       asignarTextoElemento ('h1','Juego del número secreto');
       asignarTextoElemento ('p', `Indica un número del 1 al ${numeroMaximo}`);
       numeroSecreto = generarNumeroSecreto();
       intentos = 1;
       
}

function reiniciarJuego() {

       //Limpiar la Caja
       limpiarCaja();

       //Indicar Intervalo de Números
       //Genéro el Número Aleatorio
       //Inicializar el Número de Intentos
       condicionesIniciales();

       //Desabilitar el botón de Nuevo Juego
       document.querySelector('#reiniciar').setAttribute('disabled','true');

       //Reiniciar la lista de Sorteo
       listasNumerosSorteados = [];
       
       
}

condicionesIniciales();

