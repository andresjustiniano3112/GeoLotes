const { Reserva, Lote } = require('../models');

const reservasController = {
    // Crear reserva
    crearReserva: async (req, res) => {
        try {
            const { lote_id, nombre_cliente, email_cliente, telefono_cliente } = req.body;

            const lote = await Lote.findByPk(lote_id);
            if (!lote) {
                return res.status(404).json({ error: 'Lote no encontrado' });
            }

            if (lote.estado !== 'disponible') {
                return res.status(400).json({ error: 'Este lote no está disponible' });
            }

            // Cambiar estado del lote a reservado
            await lote.update({ estado: 'reservado' });

            const reserva = await Reserva.create({
                lote_id,
                nombre_cliente,
                email_cliente,
                telefono_cliente,
                estado: 'pendiente',
            });

            res.status(201).json({
                reserva,
                mensaje: 'Reserva creada exitosamente. Por favor realiza el pago para confirmar.',
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Obtener reservas de un lote
    obtenerReservasPorLote: async (req, res) => {
        try {
            const { lote_id } = req.params;

            const reservas = await Reserva.findAll({
                where: { lote_id },
                include: { association: 'lote', attributes: ['nombre', 'precio'] },
            });

            res.json(reservas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Confirmar pago (simular pago)
    confirmarPago: async (req, res) => {
        try {
            const { reserva_id } = req.params;

            const reserva = await Reserva.findByPk(reserva_id, {
                include: { association: 'lote' },
            });

            if (!reserva) {
                return res.status(404).json({ error: 'Reserva no encontrada' });
            }

            // Actualizar reserva a confirmada
            await reserva.update({
                estado: 'confirmada',
                fecha_pago: new Date(),
            });

            // Cambiar estado del lote a vendido
            await reserva.lote.update({ estado: 'vendido' });

            res.json({
                reserva,
                mensaje: 'Pago confirmado. ¡Lote comprado exitosamente!',
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Cancelar reserva
    cancelarReserva: async (req, res) => {
        try {
            const { reserva_id } = req.params;

            const reserva = await Reserva.findByPk(reserva_id, {
                include: { association: 'lote' },
            });

            if (!reserva) {
                return res.status(404).json({ error: 'Reserva no encontrada' });
            }

            // Actualizar reserva a cancelada
            await reserva.update({ estado: 'cancelada' });

            // Cambiar estado del lote de vuelta a disponible
            await reserva.lote.update({ estado: 'disponible' });

            res.json({
                mensaje: 'Reserva cancelada. El lote está disponible nuevamente.',
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
};

module.exports = reservasController;
