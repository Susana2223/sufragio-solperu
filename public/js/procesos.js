
const API = "/api/procesos";

// Gestion del DOM
const listaProcesos = document.getElementById("listaProcesos");

// Agrupar procesos, candidatos y propuestas
function agruparProcesos(registros) {

    const procesos = [];

    registros.forEach(p => {

        let proceso = procesos.find(x => x.proceso_id === p.proceso_id);

        if (!proceso) {
            proceso = {
                proceso_id: p.proceso_id,
                nombre: p.proceso,
                objetivo: p.objetivo,
                periodo: p.periodo,
                fecha: p.fecha,
                hora_inicio: p.hora_inicio,
                hora_fin: p.hora_fin,
                fecha_creacion: p.fecha_creacion,
                estado: p.estado,
                candidatos: []
            };

            procesos.push(proceso);
        }

        let candidato = proceso.candidatos.find(x => x.candidato_id === p.candidato_id);

        if (!candidato) {
            candidato = {
                candidato_id: p.candidato_id,
                nombre: p.candidato,
                cargo: p.cargo,
                slogan: p.slogan,
                propuestas: []
            };

            proceso.candidatos.push(candidato);
        }

        if (p.propuesta && !candidato.propuestas.includes(p.propuesta)) {
            candidato.propuestas.push(p.propuesta);
        }
    });

    return procesos;
}

// Dibujar procesos
function dibujarProcesos(registros) {

    if (registros.length === 0) {
        listaProcesos.innerHTML = "<p>No hay procesos registrados.</p>";
        return;
    }

    const procesos = agruparProcesos(registros);

    listaProcesos.innerHTML = "";

    procesos.forEach(p => {

        let tarjetasCandidatos = "";

        p.candidatos.forEach(c => {

            let listaPropuestas = "";

            c.propuestas.forEach(propuesta => {
                listaPropuestas += `<li>${propuesta}</li>`;
            });

            tarjetasCandidatos += `
                <div class="border rounded p-3 mb-3">
                    <h5>${c.nombre}</h5>
                    <p><strong>Cargo:</strong> ${c.cargo}</p>
                    <p><strong>Slogan:</strong> ${c.slogan}</p>
                    <strong>Propuestas:</strong>
                    <ul>
                        ${listaPropuestas}
                    </ul>
                </div>
            `;
        });

        listaProcesos.innerHTML += `
            <div class="card mb-4">
                <div class="card-body">
                    <h3>${p.nombre}</h3>
                    <p><strong>Objetivo:</strong> ${p.objetivo}</p>
                    <p><strong>Periodo:</strong> ${p.periodo}</p>
                    <p><strong>Fecha:</strong> ${p.fecha}</p>
                    <p><strong>Horario:</strong> ${p.hora_inicio} a ${p.hora_fin}</p>
                    <p><strong>Creado el:</strong> ${p.fecha_creacion}</p>
                    <p><strong>Estado:</strong> ${p.estado}</p>

                    <hr>

                    <h4>Candidatos</h4>
                    ${tarjetasCandidatos}
                </div>
            </div>
        `;
    });
}

// Cargar procesos
async function cargarProcesos() {
    try {
        const respuesta = await fetch(API);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            console.error(resultado.message);
            return;
        }

        dibujarProcesos(resultado.data);

    } catch (e) {
        console.error(e);
    }
}

// Ejecutar funcion
cargarProcesos();
