require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

// Importar rutas
const authRoutes = require('./routes/auth');
const lotesRoutes = require('./routes/lotes');
const reservasRoutes = require('./routes/reservas');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Sincronizar base de datos
sequelize.sync({ force: false }).then(() => {
    console.log('Base de datos sincronizada');
}).catch(err => {
    console.error('Error al sincronizar BD:', err);
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/lotes', lotesRoutes);
app.use('/api/reservas', reservasRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
    res.json({ mensaje: 'Servidor GEO LOTES funcionando' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
