require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rescateRoutes = require('./routes/rescateRoutes');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const origenesPermitidos = [
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(helmet());
app.use(cors({ origin: origenesPermitidos }));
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

app.listen(PORT, HOST, () => {
  console.log('Servidor ejecutandose en puerto ' + PORT + ' (' + HOST + ')');
});
