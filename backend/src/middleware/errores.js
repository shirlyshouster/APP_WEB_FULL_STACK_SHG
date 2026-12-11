function noEncontrado(req, res) {
  res.status(404).json({ success: false, message: 'Ruta no encontrada.' });
}

function manejarError(err, req, res, next) {
  console.error(err);
  res.status(500).json({ success: false, message: 'Error interno del servidor.' });
}

module.exports = { noEncontrado, manejarError };
