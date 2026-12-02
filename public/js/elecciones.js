
const API = "/api/resultados";

// Gestion del DOM
const cuerpoTabla = document.getElementById("cuerpoTabla");

// Dibujar tabla
function dibujarTabla(resultados) {

    if (resultados.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    No hay resultados registrados
                </td>
            </tr>
        `;
        return;
    }

    cuerpoTabla.innerHTML = "";

    resultados.forEach(r => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${r.proceso}</td>
                <td>${r.candidato}</td>
                <td>${r.cargo}</td>
                <td>${r.total_votos}</td>
                <td>${r.estado}</td>
            </tr>
        `;
    });
}

// Cargar resultados
async function cargarResultados() {
    try {
        const respuesta = await fetch(API);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            console.error(resultado.message);
            return;
        }

        dibujarTabla(resultado.data);
        console.log(resultado);

    } catch (e) {
        console.error(e);
    }
}

// Ejecutar funcion
cargarResultados();
