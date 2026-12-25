const modelo = require('../models/rescateModel');

const estados = [
    'Pendiente',
    'En proceso',
    'Rescatado',
    'Adoptado'
];

const validarDatos = (datos) => {
    if (!datos || !datos.especie ||
        !datos.ubicacion || !datos.descripcion) {
        return 'Especie, ubicacion y descripcion son obligatorios';
    }

    if (datos.estado && !estados.includes(datos.estado)) {
        return 'Estado no valido';
    }

    return null;
};

const listar = async (req, res) => {
    try {
        const rescates = await modelo.obtenerRescates();
        res.status(200).json(rescates);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los rescates'
        });
    }
};

const buscar = async (req, res) => {
    try {
        const rescate = await modelo.obtenerRescatePorId(req.params.id);

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json(rescate);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al buscar el rescate'
        });
    }
};

const crear = async (req, res) => {
    try {
        const errorDatos = validarDatos(req.body);

        if (errorDatos) {
            return res.status(400).json({
                mensaje: errorDatos
            });
        }

        const rescate = await modelo.crearRescate(req.body);
        res.status(201).json(rescate);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el rescate'
        });
    }
};

const actualizar = async (req, res) => {
    try {
        const errorDatos = validarDatos(req.body);

        if (errorDatos || !req.body.estado) {
            return res.status(400).json({
                mensaje: errorDatos || 'El estado es obligatorio'
            });
        }

        const rescate = await modelo.actualizarRescate(
            req.params.id,
            req.body
        );

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json(rescate);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el rescate'
        });
    }
};

const eliminar = async (req, res) => {
    try {
        const rescate = await modelo.eliminarRescate(req.params.id);

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el rescate'
        });
    }
};

module.exports = {
    listar,
    buscar,
    crear,
    actualizar,
    eliminar
};
