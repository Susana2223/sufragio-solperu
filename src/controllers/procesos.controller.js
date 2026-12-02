const { pool } = require('../config/database');

// GET /api/procesos
const listarProcesos = async (req, res) => {
    try {
        const [registros] = await pool.query(`
            SELECT
                p.id AS proceso_id,
                p.nombre AS proceso,
                p.objetivo,
                p.periodo,
                DATE_FORMAT(p.fecha, '%d/%m/%Y') AS fecha,
                TIME_FORMAT(p.hora_inicio, '%H:%i') AS hora_inicio,
                TIME_FORMAT(p.hora_fin, '%H:%i') AS hora_fin,
                DATE_FORMAT(p.fecha_creacion, '%d/%m/%Y %H:%i') AS fecha_creacion,
                p.estado,
                c.id AS candidato_id,
                CONCAT(t.nombres, ' ', t.apellidos) AS candidato,
                c.cargo_postula AS cargo,
                c.slogan,
                pr.descripcion AS propuesta
            FROM proceso p
            INNER JOIN candidato c ON p.id = c.proceso_id
            INNER JOIN trabajador t ON c.trabajador_id = t.id
            LEFT JOIN propuesta pr ON c.id = pr.candidato_id
            ORDER BY p.id, c.id, pr.id
        `);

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

module.exports = {
    listarProcesos
};
