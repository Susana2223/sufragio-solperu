
const { pool } = require('../config/database');

// GET /api/resultados
const listarResultados = async (req, res) => {
    try {
        const [registros] = await pool.query(`
            SELECT
                p.nombre AS proceso,
                CONCAT(t.nombres, ' ', t.apellidos) AS candidato,
                c.cargo_postula AS cargo,
                COUNT(v.id) AS total_votos,
                p.estado
            FROM proceso p
            INNER JOIN candidato c ON p.id = c.proceso_id
            INNER JOIN trabajador t ON c.trabajador_id = t.id
            LEFT JOIN voto v ON v.candidato_id = c.id
                AND v.proceso_id = p.id
            GROUP BY
                p.id, p.nombre, p.estado,
                c.id, t.nombres, t.apellidos,
                c.cargo_postula
            ORDER BY p.id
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
    listarResultados
};
