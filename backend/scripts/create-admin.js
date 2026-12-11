require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../src/config/db');

(async () => {
  try {
    const nombre = process.argv[2];
    const correo = process.argv[3];
    const password = process.argv[4];
    if (!nombre || !correo || !password || password.length < 12) {
      console.error('Uso: npm run admin:create -- "Administrador SHG" admin@shg.local "ClaveLarga_2026!" (mínimo 12 caracteres)');
      process.exit(1);
    }
    const hash = await bcrypt.hash(password, 12);
    await pool.execute(
      'INSERT INTO usuarios (nombre,correo,password_hash) VALUES (?,?,?)',
      [nombre, correo.toLowerCase(), hash]
    );
    console.log('Administrador creado correctamente.');
  } catch (e) {
    console.error('No se pudo crear el administrador:', e.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
