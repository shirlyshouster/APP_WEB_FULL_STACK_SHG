require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');
const port = process.env.PORT || 3000;

(async () => {
  try {
    await pool.query('SELECT 1');
    console.log('Conexión a MySQL exitosa.');
    app.listen(port, () => console.log(`API SHG escuchando en http://localhost:${port}`));
  } catch (error) {
    console.error('No fue posible conectar con MySQL. Revise .env y el servicio MySQL.', error.message);
    process.exit(1);
  }
})();
