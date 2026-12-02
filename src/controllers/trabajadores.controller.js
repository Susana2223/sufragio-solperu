const { pool } = require('../config/database');

// GET /api/trabajadores
const listarTrabajadores = async (req, res) => {
    try {
        const [registros] = await pool.query(`
            SELECT
                id,
                dni,
                nombres,
                apellidos,
                genero,
                DATE_FORMAT(fechanacimiento, '%d/%m/%Y') AS fechanacimiento,
                tipocontrato,
                cargo,
                area
            FROM trabajador
            ORDER BY id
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

// POST /api/trabajadores
const registrarTrabajador = async (req, res) => {
    try {
        const { dni, nombres, apellidos, genero, fechanacimiento, tipocontrato, cargo, area } = req.body;

        if (!/^[0-9]{8}$/.test(dni)) {
            return res.status(400).json({ ok: false, message: "El DNI debe tener 8 dígitos" });
        }

        if (!nombres || !apellidos || !fechanacimiento || !cargo || !area) {
            return res.status(400).json({ ok: false, message: "Complete todos los campos" });
        }

        if (!['M', 'F'].includes(genero)) {
            return res.status(400).json({ ok: false, message: "Género no válido" });
        }

        if (!['directo', 'tercero'].includes(tipocontrato)) {
            return res.status(400).json({ ok: false, message: "Tipo de contrato no válido" });
        }

        await pool.query(
            `INSERT INTO trabajador (dni, nombres, apellidos, genero, fechanacimiento, tipocontrato, cargo, area)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [dni, nombres, apellidos, genero, fechanacimiento, tipocontrato, cargo, area]
        );

        return res.status(201).json({
            ok: true,
            message: "Trabajador registrado correctamente"
        });

    } catch (e) {
        // El DNI es UNIQUE en la tabla
        if (e.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ ok: false, message: "Ya existe un trabajador con ese DNI" });
        }
        console.error(e);
        return res.status(500).json({
            ok: false,
            message: "Error interno en el servidor"
        });
    }
};

module.exports = {
    listarTrabajadores,
    registrarTrabajador
};
