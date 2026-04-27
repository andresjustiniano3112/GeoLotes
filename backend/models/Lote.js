const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Lote = sequelize.define('Lote', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    descripcion: {
        type: DataTypes.TEXT,
    },
    precio: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    tamaño: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    ubicacion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    latitude: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    longitude: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    estado: {
        type: DataTypes.ENUM('disponible', 'reservado', 'vendido'),
        defaultValue: 'disponible',
    },
    imagen_url: {
        type: DataTypes.STRING,
    },
    geometria: {
        type: DataTypes.JSON,
        comment: 'GeoJSON polygon para el mapa',
    },
}, {
    timestamps: true,
    tableName: 'lotes',
});

Lote.belongsTo(User, { as: 'inmobiliaria', foreignKey: 'inmobiliaria_id' });
User.hasMany(Lote, { foreignKey: 'inmobiliaria_id' });

module.exports = Lote;
