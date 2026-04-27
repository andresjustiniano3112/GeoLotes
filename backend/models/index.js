const sequelize = require('../config/database');
const User = require('./User');
const Lote = require('./Lote');
const Reserva = require('./Reserva');

module.exports = {
    sequelize,
    User,
    Lote,
    Reserva,
};
