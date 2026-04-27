const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const registroController = {
    registro: async (req, res) => {
        try {
            const { nombre_empresa, email, password, telefono, ciudad } = req.body;

            const usuarioExistente = await User.findOne({ where: { email } });
            if (usuarioExistente) {
                return res.status(400).json({ error: 'El email ya está registrado' });
            }

            const passwordHash = await bcrypt.hash(password, 10);

            const usuario = await User.create({
                nombre_empresa,
                email,
                password: passwordHash,
                telefono,
                ciudad,
            });

            const token = jwt.sign(
                { id: usuario.id, email: usuario.email },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            res.status(201).json({
                mensaje: 'Registro exitoso',
                usuario: { id: usuario.id, nombre_empresa: usuario.nombre_empresa, email: usuario.email },
                token,
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const usuario = await User.findOne({ where: { email } });
            if (!usuario) {
                return res.status(401).json({ error: 'Credenciales inválidas' });
            }

            const passwordValido = await bcrypt.compare(password, usuario.password);
            if (!passwordValido) {
                return res.status(401).json({ error: 'Credenciales inválidas' });
            }

            const token = jwt.sign(
                { id: usuario.id, email: usuario.email },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            res.json({
                mensaje: 'Login exitoso',
                usuario: { id: usuario.id, nombre_empresa: usuario.nombre_empresa, email: usuario.email },
                token,
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
};

module.exports = registroController;
