const modelo = require('../models/rescateModel');

const categorias = ['Perro', 'Gato', 'Silvestre'];
const urgencias = ['Alta', 'Media', 'Baja'];
const estados = [
    'Rescatado',
    'En Tratamiento',
    'En Adopción',
    'Adoptado'
];

const validarDatos = (datos) => {
    if (!datos || typeof datos.titulo !== 'string' ||
        !datos.titulo.trim() || datos.titulo.length > 100) {
        return 'El titulo es obligatorio y admite hasta 100 caracteres';
    }

    if (typeof datos.descripcion !== 'string' ||
        !datos.descripcion.trim()) {
        return 'La descripcion es obligatoria';
    }

    if (!categorias.includes(datos.categoria)) {
        return 'Categoria no valida';
    }

    if (!urgencias.includes(datos.urgencia)) {
        return 'Urgencia no valida';
    }

    if (!estados.includes(datos.estado)) {
        return 'Estado no valido';
    }

    const camposOpcionales = {
        raza: 100,
        ubicacion: 200,
        responsable: 100
    };

    for (const [campo, limite] of Object.entries(camposOpcionales)) {
        if (datos[campo] != null &&
            (typeof datos[campo] !== 'string' ||
            datos[campo].length > limite)) {
            return 'Campo no valido: ' + campo;
        }
    }

    return null;
};

const idValido = (id) => {
    return /^\d+$/.test(id) &&
        Number(id) > 0 &&
        Number(id) <= 2147483647;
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
        if (!idValido(req.params.id)) {
            return res.status(400).json({
                mensaje: 'ID no valido'
            });
        }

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
        if (!idValido(req.params.id)) {
            return res.status(400).json({
                mensaje: 'ID no valido'
            });
        }

        const errorDatos = validarDatos(req.body);

        if (errorDatos) {
            return res.status(400).json({
                mensaje: errorDatos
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
        if (!idValido(req.params.id)) {
            return res.status(400).json({
                mensaje: 'ID no valido'
            });
        }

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
