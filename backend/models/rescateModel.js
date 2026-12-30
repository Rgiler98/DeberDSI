const pool = require('../config/database');

const obtenerRescates = async () => {
    const resultado = await pool.query(
        'SELECT * FROM rescates ORDER BY id'
    );
    return resultado.rows;
};

const obtenerRescatePorId = async (id) => {
    const resultado = await pool.query(
        'SELECT * FROM rescates WHERE id = $1',
        [id]
    );
    return resultado.rows[0];
};

const crearRescate = async (datos) => {
    const resultado = await pool.query(
        `INSERT INTO rescates
        (titulo, descripcion, categoria, urgencia, estado,
        raza, ubicacion, responsable)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *`,
        [
            datos.titulo,
            datos.descripcion,
            datos.categoria,
            datos.urgencia,
            datos.estado,
            datos.raza ?? null,
            datos.ubicacion ?? null,
            datos.responsable ?? null
        ]
    );
    return resultado.rows[0];
};

const actualizarRescate = async (id, datos) => {
    const resultado = await pool.query(
        `UPDATE rescates SET
        titulo = $1,
        descripcion = $2,
        categoria = $3,
        urgencia = $4,
        estado = $5,
        raza = COALESCE($6, raza),
        ubicacion = COALESCE($7, ubicacion),
        responsable = COALESCE($8, responsable)
        WHERE id = $9
        RETURNING *`,
        [
            datos.titulo,
            datos.descripcion,
            datos.categoria,
            datos.urgencia,
            datos.estado,
            datos.raza ?? null,
            datos.ubicacion ?? null,
            datos.responsable ?? null,
            id
        ]
    );
    return resultado.rows[0];
};

const eliminarRescate = async (id) => {
    const resultado = await pool.query(
        'DELETE FROM rescates WHERE id = $1 RETURNING *',
        [id]
    );
    return resultado.rows[0];
};

module.exports = {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
};
