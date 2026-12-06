import express from 'express';
import { pool } from './db.js';
import { PORT } from './config.js';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/ping', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT "hello world" AS RESULT');
    console.log(rows);
    res.json(rows[0]);
  } catch (error) {
    console.error('Error al consultar MySQL:', error);
    res.status(500).json({ error: 'Error de conexión con la base de datos' });
  }
});

app.get('/create', async (req, res) => {
  try {
    const [result] = await pool.query('INSERT INTO users (name) VALUES ("John")');
    res.json(result);
  } catch (error) {
    console.error('Error al insertar en MySQL:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log('Server on port', PORT);
});