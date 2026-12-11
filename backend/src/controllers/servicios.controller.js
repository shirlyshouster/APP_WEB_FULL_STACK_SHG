const pool = require('../config/db');

async function listar(req, res, next) {
  try {
    const [rows] = await pool.execute(
      'SELECT id,nombre,slug,descripcion,categoria,imagen,activo FROM servicios WHERE activo = 1 ORDER BY id'
    );
    res.json({ success: true, data: rows });
  } catch (err) { next(err); }
}

async function obtener(req, res, next) {
  try {
    const [rows] = await pool.execute('SELECT * FROM servicios WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Servicio no encontrado.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
}

async function crear(req, res, next) {
  try {
    const { nombre, slug, descripcion, categoria, imagen, activo = true } = req.body;
    if (!nombre || !slug || !descripcion) return res.status(400).json({ success: false, message: 'Nombre, slug y descripción son obligatorios.' });
    const [result] = await pool.execute(
      'INSERT INTO servicios (nombre,slug,descripcion,categoria,imagen,activo) VALUES (?,?,?,?,?,?)',
      [nombre.trim(), slug.trim(), descripcion.trim(), categoria || null, imagen || null, Boolean(activo)]
    );
    res.status(201).json({ success: true, data: { id: result.insertId } });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'El slug ya existe.' });
    next(err);
  }
}

async function actualizar(req, res, next) {
  try {
    const { nombre, slug, descripcion, categoria, imagen, activo } = req.body;
    if (!nombre || !slug || !descripcion) return res.status(400).json({ success: false, message: 'Nombre, slug y descripción son obligatorios.' });
    const [result] = await pool.execute(
      'UPDATE servicios SET nombre=?,slug=?,descripcion=?,categoria=?,imagen=?,activo=? WHERE id=?',
      [nombre.trim(), slug.trim(), descripcion.trim(), categoria || null, imagen || null, Boolean(activo), req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Servicio no encontrado.' });
    res.json({ success: true, message: 'Servicio actualizado.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'El slug ya existe.' });
    next(err);
  }
}

async function eliminar(req, res, next) {
  try {
    const [result] = await pool.execute('DELETE FROM servicios WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Servicio no encontrado.' });
    res.status(204).send();
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') return res.status(409).json({ success: false, message: 'No se puede eliminar: existen solicitudes asociadas.' });
    next(err);
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
