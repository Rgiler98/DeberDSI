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
    const {
        nombre_animal, especie, raza, ubicacion,
        descripcion, estado, responsable
    } = datos;

    const resultado = await pool.query(
        `INSERT INTO rescates
        (nombre_animal, especie, raza, ubicacion,
        descripcion, estado, responsable)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
        [
            nombre_animal, especie, raza, ubicacion,
            descripcion, estado || 'Pendiente', responsable
        ]
    );

    return resultado.rows[0];
};

const actualizarRescate = async (id, datos) => {
    const {
        nombre_animal, especie, raza, ubicacion,
        descripcion, estado, responsable
    } = datos;

    const resultado = await pool.query(
        `UPDATE rescates SET
        nombre_animal = $1,
        especie = $2,
        raza = $3,
        ubicacion = $4,
        descripcion = $5,
        estado = $6,
        responsable = $7
        WHERE id = $8
        RETURNING *`,
        [
            nombre_animal, especie, raza, ubicacion,
            descripcion, estado, responsable, id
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
