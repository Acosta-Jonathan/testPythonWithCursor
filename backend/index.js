
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { Pool } = require('pg');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

pool.on('error', (err, client) => {
  console.error('Error inesperado en el cliente inactivo de la base de datos', err);
  process.exit(-1);
});

app.get('/', (req, res) => {
  res.send('¡Hola desde el backend!');
});

app.get('/test-db', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.json({
      message: 'Conexión a la base de datos exitosa!',
      timestamp: result.rows[0].now,
    });
  } catch (err) {
    console.error('Error al conectar o consultar la base de datos', err);
    res.status(500).json({ error: 'Error al conectar o consultar la base de datos' });
  }
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

