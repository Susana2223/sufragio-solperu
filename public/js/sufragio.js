
const API = "/api/sufragio";

// Gestion del DOM
const inputDni = document.getElementById("dni");
const btnVerificar = document.getElementById("btnVerificar");
const datosTrabajador = document.getElementById("datosTrabajador");
const panelVotacion = document.getElementById("panelVotacion");
const selectProceso = document.getElementById("proceso");
const listaCandidatos = document.getElementById("listaCandidatos");
const btnConfirmar = document.getElementById("btnConfirmar");
const mensajeVoto = document.getElementById("mensajeVoto");

let dniActual = "";
let candidatoSeleccionado = null;

// Mostrar mensajes
function mostrarMensaje(div, texto, ok) {
    div.textContent = texto;
    div.className = "mensaje " + (ok ? "ok" : "error");
}

// Volver a dejar la lista de candidatos vacia
function limpiarCandidatos() {
    candidatoSeleccionado = null;
    btnConfirmar.disabled = true;
    listaCandidatos.innerHTML = "Seleccione un proceso para visualizar los candidatos.";
}

// Paso 1: verificar el DNI
async function verificarDni() {
    const dni = inputDni.value;

    mensajeVoto.textContent = "";
    panelVotacion.hidden = true;

    try {
        const respuesta = await fetch(`${API}/trabajador/${dni}`);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarMensaje(datosTrabajador, resultado.message, false);
            return;
        }

        dniActual = dni;
        mostrarMensaje(datosTrabajador, "Trabajador: " + resultado.trabajador, true);

        // Llenar los procesos habilitados
        selectProceso.innerHTML = '<option value="">Seleccione un proceso</option>';

        resultado.procesos.forEach(p => {
            if (p.ya_voto > 0) {
                // Si ya sufrago en ese proceso no puede marcar su eleccion
                selectProceso.innerHTML += `<option value="${p.id}" disabled>${p.nombre} - Ya sufragó</option>`;
            } else {
                selectProceso.innerHTML += `<option value="${p.id}">${p.nombre}</option>`;
            }
        });

        limpiarCandidatos();
        panelVotacion.hidden = false;

    } catch (e) {
        console.error(e);
    }
}

// Paso 2: cargar los candidatos del proceso elegido
async function cargarCandidatos() {
    const procesoId = selectProceso.value;

    mensajeVoto.textContent = "";
    limpiarCandidatos();

    if (procesoId === "") {
        return;
    }

    try {
        const respuesta = await fetch(`${API}/candidatos/${procesoId}`);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            console.error(resultado.message);
            return;
        }

        if (resultado.data.length === 0) {
            listaCandidatos.innerHTML = "Este proceso no tiene candidatos.";
            return;
        }

        listaCandidatos.innerHTML = "";

        resultado.data.forEach(c => {
            const tarjeta = document.createElement("div");
            tarjeta.className = "candidato-card";
            tarjeta.innerHTML = `
                <h5>${c.candidato}</h5>
                <p>"${c.slogan}"</p>
            `;

            // Al hacer clic se marca el candidato
            tarjeta.addEventListener("click", () => {
                document.querySelectorAll(".candidato-card").forEach(x => x.classList.remove("seleccionado"));
                tarjeta.classList.add("seleccionado");
                candidatoSeleccionado = c;
                btnConfirmar.disabled = false;
            });

            listaCandidatos.appendChild(tarjeta);
        });

    } catch (e) {
        console.error(e);
    }
}

// Paso 3: confirmar el voto
async function confirmarVoto() {

    if (!confirm(`¿Está seguro que desea votar por ${candidatoSeleccionado.candidato}?`)) {
        return;
    }

    const datos = {
        dni: dniActual,
        proceso_id: selectProceso.value,
        candidato_id: candidatoSeleccionado.id
    };

    try {
        const respuesta = await fetch(`${API}/votar`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        const resultado = await respuesta.json();

        mostrarMensaje(mensajeVoto, resultado.message, resultado.ok);

        if (resultado.ok) {
            // Ese proceso ya no se puede volver a votar
            const opcion = selectProceso.options[selectProceso.selectedIndex];
            opcion.disabled = true;
            opcion.textContent += " - Ya sufragó";
            selectProceso.value = "";
            limpiarCandidatos();
        }

    } catch (e) {
        console.error(e);
    }
}

btnVerificar.addEventListener("click", verificarDni);
selectProceso.addEventListener("change", cargarCandidatos);
btnConfirmar.addEventListener("click", confirmarVoto);
