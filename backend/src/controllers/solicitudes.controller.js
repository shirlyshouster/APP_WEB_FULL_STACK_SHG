const pool = require('../config/db');

async function crear(req, res, next) {
  try {
    const { servicio_id, nombre_empresa, correo, telefono, detalle } = req.body;
    if (!Number.isInteger(Number(servicio_id)) || !nombre_empresa || !correo || !detalle) {
      return res.status(400).json({ success: false, message: 'Servicio, nombre/empresa, correo y detalle son obligatorios.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(correo))) {
      return res.status(400).json({ success: false, message: 'El correo no tiene un formato válido.' });
    }
    if (String(nombre_empresa).trim().length < 2 || String(detalle).trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Verifique la longitud del nombre y del detalle.' });
    }
    const [servicios] = await pool.execute('SELECT id FROM servicios WHERE id = ? AND activo = 1', [Number(servicio_id)]);
    if (!servicios.length) return res.status(400).json({ success: false, message: 'El servicio seleccionado no existe o está inactivo.' });
    const [result] = await pool.execute(
      'INSERT INTO solicitudes (servicio_id,nombre_empresa,correo,telefono,detalle) VALUES (?,?,?,?,?)',
      [Number(servicio_id), String(nombre_empresa).trim(), String(correo).trim().toLowerCase(), telefono || null, String(detalle).trim()]
    );
    res.status(201).json({ success: true, message: 'Solicitud registrada correctamente.', data: { id: result.insertId, estado: 'nueva' } });
  } catch (err) { next(err); }
}

async function listar(req, res, next) {
  try {
    const [rows] = await pool.execute(
      `SELECT s.*, v.nombre AS servicio_nombre
       FROM solicitudes s JOIN servicios v ON v.id=s.servicio_id
       ORDER BY s.fecha_creacion DESC`
    );
    res.json({ success: true, data: rows });
  } catch (err) { next(err); }
}

async function obtener(req, res, next) {
  try {
    const [rows] = await pool.execute(
      `SELECT s.*, v.nombre AS servicio_nombre FROM solicitudes s
       JOIN servicios v ON v.id=s.servicio_id WHERE s.id=?`, [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'Solicitud no encontrada.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
}

async function actualizar(req, res, next) {
  try {
    const { servicio_id, nombre_empresa, correo, telefono, detalle, estado } = req.body;
    const estados = ['nueva','en_revision','atendida','cerrada'];
    if (!Number.isInteger(Number(servicio_id)) || !nombre_empresa || !correo || !detalle || !estados.includes(estado)) {
      return res.status(400).json({ success: false, message: 'Datos incompletos o estado no permitido.' });
    }
    const [result] = await pool.execute(
      `UPDATE solicitudes SET servicio_id=?,nombre_empresa=?,correo=?,telefono=?,detalle=?,estado=? WHERE id=?`,
      [Number(servicio_id), nombre_empresa.trim(), correo.trim().toLowerCase(), telefono || null, detalle.trim(), estado, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Solicitud no encontrada.' });
    res.json({ success: true, message: 'Solicitud actualizada.' });
  } catch (err) { next(err); }
}

async function eliminar(req, res, next) {
  try {
    const [result] = await pool.execute('DELETE FROM solicitudes WHERE id=?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Solicitud no encontrada.' });
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
