const router = require('express').Router();
const c = require('../controllers/solicitudes.controller');
const { autenticar, soloAdministrador } = require('../middleware/auth');
router.post('/', c.crear);
router.get('/', autenticar, soloAdministrador, c.listar);
router.get('/:id', autenticar, soloAdministrador, c.obtener);
router.put('/:id', autenticar, soloAdministrador, c.actualizar);
router.delete('/:id', autenticar, soloAdministrador, c.eliminar);
module.exports = router;
