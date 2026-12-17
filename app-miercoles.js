const CLAVE_PERFIL = "perfilUsuario";
const botonBorrar = document.getElementById("borrar-perfil");
const mensaje= document.querySelector("#mensaje");
const formulario= document.querySelector("#formulario-perfil");
const tarjetaPerfil= document.querySelector("#tarjeta-perfil");
const perfilVacio= document.querySelector("#perfil-vacio");
const listaIntereses= document.querySelector("#lista-intereses");
// nombre estudios intereses presentacion
const campoNombre=document.querySelector("#nombre");
const campoEstudios=document.querySelector("#estudios");
const campoPresentacion=document.querySelector("#presentacion");

//comentario
let perfilActual = null;

function rellenarFormulario(){
    campoNombre.value = perfilActual.nombre;
    campoEstudios.value = perfilActual.estudios;
    campoPresentacion.value = perfilActual.presentacion;

    formulario.querySelectorAll('input[name="intereses"]').forEach(casilla =>{
       casilla.checked = perfil.intereses.includes(casilla.value);
    });

}

function leerPerfil(){
    const datosGuardados=localStorage.getItem(CLAVE_PERFIL);
    if(datosGuardados.length===null){
        return null;
    }

    const perfilGuardado=JSON.parse(datosGuardados);

    return {
        nombre: perfilGuardado["nombre"],
        estudios: perfilGuardado.estudios,
        intereses: perfilGuardado.intereses,
        presentacion: perfilGuardado.presentacion
    };



}

function mostrarMensaje(texto){
    mensaje.innerText = texto;
}

function pintarPerfil(){
    if(perfilActual === null){
        // No tengo datos
        tarjetaPerfil.hidden=true;
        perfilVacio.hidden=false;
        return;
    }

    document.querySelector("#nombre-perfil").textContent = perfilActual.nombre;
    document.querySelector("#estudios-perfil").textContent = perfilActual.estudios;
    document.querySelector("#presentacion-perfil").textContent = perfilActual.presentacion;

    listaIntereses.replaceChildren();
    perfilActual.intereses.forEach(interes =>{
        const elemento = document.createElement("li");
        elemento.textContent=interes;
        listaIntereses.append(elemento);
    })

    tarjetaPerfil.hidden=false;
    perfilVacio.hidden=true;
}

botonBorrar.addEventListener("click", function(){
    localStorage.removeItem(CLAVE_PERFIL);
    mostrarMensaje("Perfil eliminado de localStorage");
    perfilActual = null;
    pintarPerfil();
})

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    const datosFormulario = new FormData(formulario);

    const perfilNuevo = {
        nombre: datosFormulario.get("nombre"),
        estudios: datosFormulario.get("estudios"),
        intereses: datosFormulario.getAll("intereses"),
        presentacion: datosFormulario.get("presentacion"),
    }
    perfilActual = perfilNuevo;

    localStorage.setItem(CLAVE_PERFIL, JSON.stringify(perfilNuevo));

    mostrarMensaje("Perfil guardado de localStorage");
    pintarPerfil();
})

perfilActual = leerPerfil();
pintarPerfil();
if(perfilActual !== null){
    rellenarFormulario();
}