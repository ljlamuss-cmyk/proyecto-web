// ===== Filtro de servicios =====

// Guardamos los elementos de la página en constantes
const botonesFiltro = document.querySelectorAll(".boton-filtro");
const servicios = document.querySelectorAll(".servicio");
const textoCantidad = document.getElementById("cantidad-servicios");

// Muestra solo los servicios de la categoría elegida
function filtrarServicios(categoria) {
    let cantidadVisible = 0;

    // Recorremos todos los servicios
    for (let i = 0; i < servicios.length; i++) {
        const servicio = servicios[i];
        const categoriaServicio = servicio.dataset.categoria;

        if (categoria === "todos" || categoria === categoriaServicio) {
            servicio.classList.remove("oculto");
            cantidadVisible = cantidadVisible + 1;
        } else {
            servicio.classList.add("oculto");
        }
    }

    // Mostramos cuántos servicios se ven
    textoCantidad.textContent = "Servicios mostrados: " + cantidadVisible;
}

// Marca como activo el botón que se presionó
function marcarBotonActivo(botonPresionado) {
    for (let i = 0; i < botonesFiltro.length; i++) {
        botonesFiltro[i].classList.remove("activo");
    }
    botonPresionado.classList.add("activo");
}

// Evento clic en cada botón del filtro
for (let i = 0; i < botonesFiltro.length; i++) {
    botonesFiltro[i].addEventListener("click", function () {
        const categoria = botonesFiltro[i].dataset.categoria;
        filtrarServicios(categoria);
        marcarBotonActivo(botonesFiltro[i]);
    });
}

// Al cargar la página se muestran todos los servicios
filtrarServicios("todos");
marcarBotonActivo(botonesFiltro[0]);


// ===== Validación del formulario =====

const formulario = document.getElementById("formulario");
const campoNombre = document.getElementById("nombre");
const campoCorreo = document.getElementById("correo");
const campoTipo = document.getElementById("tipo");
const campoMensaje = document.getElementById("mensaje");
const mensajeExito = document.getElementById("mensaje-exito");

// Revisa que el correo tenga un formato básico: texto@dominio.com
function correoEsValido(correo) {
    const posicionArroba = correo.indexOf("@");
    const posicionPunto = correo.lastIndexOf(".");

    if (posicionArroba < 1) {
        return false;
    }
    if (posicionPunto < posicionArroba + 2) {
        return false;
    }
    if (posicionPunto === correo.length - 1) {
        return false;
    }
    return true;
}

// Escribe un mensaje de error debajo de un campo
function mostrarError(idError, texto) {
    document.getElementById(idError).textContent = texto;
}

// Evento de envío del formulario
formulario.addEventListener("submit", function (evento) {
    // Evita que la página se recargue
    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim();
    const tipo = campoTipo.value;
    const mensaje = campoMensaje.value.trim();
    let hayErrores = false;

    // Limpiamos los mensajes anteriores
    mostrarError("error-nombre", "");
    mostrarError("error-correo", "");
    mostrarError("error-tipo", "");
    mostrarError("error-mensaje", "");
    mensajeExito.textContent = "";

    // Validamos cada campo
    if (nombre === "") {
        mostrarError("error-nombre", "El nombre es obligatorio.");
        hayErrores = true;
    }

    if (correo === "") {
        mostrarError("error-correo", "El correo es obligatorio.");
        hayErrores = true;
    } else if (!correoEsValido(correo)) {
        mostrarError("error-correo", "Escribe un correo válido, por ejemplo: nombre@correo.com");
        hayErrores = true;
    }

    if (tipo === "") {
        mostrarError("error-tipo", "Selecciona un tipo de servicio.");
        hayErrores = true;
    }

    if (mensaje === "") {
        mostrarError("error-mensaje", "El mensaje es obligatorio.");
        hayErrores = true;
    } else if (mensaje.length < 10) {
        mostrarError("error-mensaje", "El mensaje debe tener al menos 10 caracteres.");
        hayErrores = true;
    }

    // Si todo está bien, mostramos el mensaje de éxito y limpiamos el formulario
    if (!hayErrores) {
        mensajeExito.textContent = "Gracias, " + nombre + ". Recibimos tu solicitud de " + tipo + ".";
        formulario.reset();
    }
});
