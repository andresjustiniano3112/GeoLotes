const { Lote, Reserva } = require('../models');

const lotesController = {
    // Obtener todos los lotes publicos (para Landing y Mapa)
    obtenerTodos: async (req, res) => {
        try {
            const { estado, precioMin, precioMax, tamaño } = req.query;
            let whereClause = {};

            if (estado) whereClause.estado = estado;
            if (precioMin || precioMax) {
                whereClause.precio = {};
                if (precioMin) whereClause.precio[sequelize.Op.gte] = precioMin;
                if (precioMax) whereClause.precio[sequelize.Op.lte] = precioMax;
            }
            if (tamaño) whereClause.tamaño = { [sequelize.Op.gte]: tamaño };

            const lotes = await Lote.findAll({
                where: whereClause,
                include: { association: 'inmobiliaria', attributes: ['nombre_empresa', 'ciudad'] },
            });

            res.json(lotes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Obtener lote por ID
    obtenerPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const lote = await Lote.findByPk(id, {
                include: { association: 'inmobiliaria', attributes: ['nombre_empresa', 'city', 'telefono'] },
            });

            if (!lote) {
                return res.status(404).json({ error: 'Lote no encontrado' });
            }

            res.json(lote);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Crear lote (solo de la inmobiliaria del usuario)
    crearLote: async (req, res) => {
        try {
            const usuarioId = req.usuario.id;
            const { nombre, descripcion, precio, tamaño, ubicacion, latitude, longitude, imagen_url, geometria } = req.body;

            const lote = await Lote.create({
                nombre,
                descripcion,
                precio,
                tamaño,
                ubicacion,
                latitude,
                longitude,
                imagen_url,
                geometria,
                inmobiliaria_id: usuarioId,
            });

            res.status(201).json(lote);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Actualizar lote
    actualizarLote: async (req, res) => {
        try {
            const { id } = req.params;
            const usuarioId = req.usuario.id;

            const lote = await Lote.findByPk(id);
            if (!lote) {
                return res.status(404).json({ error: 'Lote no encontrado' });
            }

            if (lote.inmobiliaria_id !== usuarioId) {
                return res.status(403).json({ error: 'No tienes permiso para actualizar este lote' });
            }

            await lote.update(req.body);
            res.json(lote);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Eliminar lote
    eliminarLote: async (req, res) => {
        try {
            const { id } = req.params;
            const usuarioId = req.usuario.id;

            const lote = await Lote.findByPk(id);
            if (!lote) {
                return res.status(404).json({ error: 'Lote no encontrado' });
            }

            if (lote.inmobiliaria_id !== usuarioId) {
                return res.status(403).json({ error: 'No tienes permiso para eliminar este lote' });
            }

            await lote.destroy();
            res.json({ mensaje: 'Lote eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Obtener lotes del panel admin (solo del usuario autenticado)
    obtenerMisLotes: async (req, res) => {
        try {
            const usuarioId = req.usuario.id;
            const lotes = await Lote.findAll({
                where: { inmobiliaria_id: usuarioId },
            });

            res.json(lotes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Estadísticas del panel admin
    estadisticas: async (req, res) => {
        try {
            const usuarioId = req.usuario.id;

            const estadisticas = await Lote.findAll({
                attributes: [
                    'estado',
                    [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'cantidad'],
                ],
                where: { inmobiliaria_id: usuarioId },
                group: ['estado'],
                raw: true,
            });

            const total = await Lote.count({ where: { inmobiliaria_id: usuarioId } });

            res.json({
                total,
                por_estado: estadisticas,
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
};

module.exports = lotesController;
