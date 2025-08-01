let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados= [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(numeroSecreto)

    console.log(`vas ${intentos} intentos`);
    if(numeroDeUsuario===numeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero después de ${intentos} ${intentos===1? "intento":"intentos"}`);
        document.getElementById("reiniciar").removeAttribute("disabled")

    }else{//A PARTIR DE AQUÍ, EL USUARIO NO ACERTÓ

        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        }else{
            asignarTextoElemento('p','El numero secreto es mayor');
        }
        //INCREMENTO DE INTENTO EN 1
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

//FUNCION QUE GENERA NUMERO RANDOM DEL 1 AL 10, SE AGREGA +1 PARA QUE NO INICIE EN 0
function generarNumeroSecreto() {
    //return math...
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    //si se sortea el ultimo numero 10 equivale a 10
    if(listaNumerosSorteados==numeroMaximo){
        asignarTextoElemento("p","todos los numeros ya fueron sorteados")
    }else{ //sino
    
        //si el numero está en la lista 
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            //si no retorna el numero generado pq no está en lista 
            //cuando el numero generado se juega, se guarda en la lista para que no salga denuevo
            listaNumerosSorteados.push(numeroGenerado)
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    //indicar mensaje de inicio
    asignarTextoElemento('h1','Juego del numero secreto uwu');
    asignarTextoElemento('p',`Escoge un numero del 1 al ${numeroMaximo}`);
    //generar nuevo numero
    numeroSecreto= generarNumeroSecreto();
    //Inicializar numero de intentosdes
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    //reinicia todo
    condicionesIniciales();
    //deshabilitar boton
    document.querySelector("#reiniciar").setAttribute("disabled",true);
}

condicionesIniciales();