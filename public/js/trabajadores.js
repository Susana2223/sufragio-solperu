
const API = "/api/trabajadores";

// Gestion del DOM
const tablaTrabajadores = document.getElementById("tablaTrabajadores");
const formTrabajador = document.getElementById("formTrabajador");
const mensaje = document.getElementById("mensaje");

// Mostrar mensajes
function mostrarMensaje(texto, ok) {
    mensaje.textContent = texto;
    mensaje.className = "mensaje " + (ok ? "ok" : "error");
}

// Dibujar tabla
function dibujarTabla(trabajadores) {

    if (trabajadores.length === 0) {
        tablaTrabajadores.innerHTML = `
            <tr>
                <td colspan="9">No hay trabajadores registrados</td>
            </tr>
        `;
        return;
    }

    tablaTrabajadores.innerHTML = "";

    trabajadores.forEach(t => {
        tablaTrabajadores.innerHTML += `
            <tr>
                <td>${t.id}</td>
                <td>${t.dni}</td>
                <td>${t.nombres}</td>
                <td>${t.apellidos}</td>
                <td>${t.genero}</td>
                <td>${t.fechanacimiento}</td>
                <td>${t.tipocontrato}</td>
                <td>${t.cargo}</td>
                <td>${t.area}</td>
            </tr>
        `;
    });
}

// Cargar trabajadores
async function cargarTrabajadores() {
    try {
        const respuesta = await fetch(API);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            console.error(resultado.message);
            return;
        }

        dibujarTabla(resultado.data);

    } catch (e) {
        console.error(e);
    }
}

// Registrar trabajador
formTrabajador.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const datos = {
        dni: document.getElementById("dni").value,
        nombres: document.getElementById("nombres").value,
        apellidos: document.getElementById("apellidos").value,
        genero: document.getElementById("genero").value,
        fechanacimiento: document.getElementById("fechanacimiento").value,
        tipocontrato: document.getElementById("tipocontrato").value,
        cargo: document.getElementById("cargo").value,
        area: document.getElementById("area").value
    };

    try {
        const respuesta = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        const resultado = await respuesta.json();

        mostrarMensaje(resultado.message, resultado.ok);

        if (resultado.ok) {
            formTrabajador.reset();
            cargarTrabajadores();
        }

    } catch (e) {
        console.error(e);
    }
});

// Ejecutar funcion
cargarTrabajadores();
