const { pool } = require('../config/database');

// Un proceso está habilitado si está ACTIVO, es hoy y la hora actual está dentro del intervalo
const PROCESO_HABILITADO = `
    p.estado = 'ACTIVO'
    AND p.fecha = CURDATE()
    AND CURTIME() BETWEEN p.hora_inicio AND p.hora_fin
`;

// GET /api/sufragio/trabajador/:dni
// Paso 1: valida el DNI y devuelve los procesos habilitados
const verificarTrabajador = async (req, res) => {
    try {
        const { dni } = req.params;

        if (!/^[0-9]{8}$/.test(dni)) {
            return res.status(400).json({ ok: false, message: "El DNI debe tener 8 dígitos" });
        }

        const [trabajadores] = await pool.query(
            "SELECT id, CONCAT(nombres, ' ', apellidos) AS nombre FROM trabajador WHERE dni = ?",
            [dni]
        );

        if (trabajadores.length === 0) {
            return res.status(404).json({ ok: false, message: "El DNI no está registrado" });
        }

        const trabajador = trabajadores[0];

        // ya_voto = 1 si el trabajador ya sufragó en ese proceso
        const [procesos] = await pool.query(`
            SELECT
                p.id,
                p.nombre,
                (SELECT COUNT(*) FROM voto v
                 WHERE v.proceso_id = p.id AND v.trabajador_id = ?) AS ya_voto
            FROM proceso p
            WHERE ${PROCESO_HABILITADO}
            ORDER BY p.id
        `, [trabajador.id]);

        if (procesos.length === 0) {
            return res.status(400).json({ ok: false, message: "No hay procesos de elección habilitados en este momento" });
        }

        return res.status(200).json({
            ok: true,
            trabajador: trabajador.nombre,
            procesos: procesos
        });

    } catch (e) {
        console.error(e);
        return res.status(500).json({
            ok: false,
            message: "Error interno en el servidor"
        });
    }
};

// GET /api/sufragio/candidatos/:procesoId
const listarCandidatos = async (req, res) => {
    try {
        const [registros] = await pool.query(`
            SELECT
                c.id,
                CONCAT(t.nombres, ' ', t.apellidos) AS candidato,
                c.slogan
            FROM candidato c
            INNER JOIN trabajador t ON c.trabajador_id = t.id
            WHERE c.proceso_id = ?
            ORDER BY c.id
        `, [req.params.procesoId]);

        return res.status(200).json({
            ok: true,
            total: registros.length,
            data: registros
        });

    } catch (e) {
        console.error(e);
        return res.status(500).json({
            ok: false,
            message: "Error interno en el servidor"
        });
    }
};

// POST /api/sufragio/votar
const registrarVoto = async (req, res) => {
    try {
        const { dni, proceso_id, candidato_id } = req.body;

        const [trabajadores] = await pool.query('SELECT id FROM trabajador WHERE dni = ?', [dni]);
        if (trabajadores.length === 0) {
            return res.status(404).json({ ok: false, message: "El DNI no está registrado" });
        }
        const trabajadorId = trabajadores[0].id;

        // El proceso debe seguir habilitado
        const [procesos] = await pool.query(
            `SELECT p.id FROM proceso p WHERE p.id = ? AND ${PROCESO_HABILITADO}`,
            [proceso_id]
        );
        if (procesos.length === 0) {
            return res.status(400).json({ ok: false, message: "El proceso no está habilitado" });
        }

        // El candidato debe pertenecer a ese proceso
        const [candidatos] = await pool.query(
            'SELECT id FROM candidato WHERE id = ? AND proceso_id = ?',
            [candidato_id, proceso_id]
        );
        if (candidatos.length === 0) {
            return res.status(400).json({ ok: false, message: "Candidato no válido" });
        }

        // No puede haber sufragado antes en ese proceso
        const [votos] = await pool.query(
            'SELECT id FROM voto WHERE proceso_id = ? AND trabajador_id = ?',
            [proceso_id, trabajadorId]
        );
        if (votos.length > 0) {
            return res.status(409).json({ ok: false, message: "Usted ya sufragó en este proceso" });
        }

        await pool.query(
            'INSERT INTO voto (proceso_id, trabajador_id, candidato_id) VALUES (?, ?, ?)',
            [proceso_id, trabajadorId, candidato_id]
        );

        return res.status(201).json({
            ok: true,
            message: "Su voto fue registrado correctamente"
        });

    } catch (e) {
        if (e.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ ok: false, message: "Usted ya sufragó en este proceso" });
        }
        console.error(e);
        return res.status(500).json({
            ok: false,
            message: "Error interno en el servidor"
        });
    }
};

module.exports = {
    verificarTrabajador,
    listarCandidatos,
    registrarVoto
};
