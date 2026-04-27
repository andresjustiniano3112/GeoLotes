const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Lote = require('./Lote');

const Reserva = sequelize.define('Reserva', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    nombre_cliente: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email_cliente: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    telefono_cliente: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada'),
        defaultValue: 'pendiente',
    },
    fecha_pago: {
        type: DataTypes.DATE,
    },
}, {
    timestamps: true,
    tableName: 'reservas',
});

Reserva.belongsTo(Lote, { as: 'lote', foreignKey: 'lote_id' });
Lote.hasMany(Reserva, { foreignKey: 'lote_id' });

module.exports = Reserva;
