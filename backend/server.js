require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rescateRoutes = require('./routes/rescateRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API REST del Sistema de Control de Rescate y Adopcion Animal',
        estado: 'Servidor funcionando'
    });
});

app.use('/api/rescates', rescateRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

app.listen(PORT, '127.0.0.1', () => {
    console.log('Servidor ejecutandose en http://localhost:' + PORT);
});
