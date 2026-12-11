const router = require('express').Router();
const c = require('../controllers/servicios.controller');
const { autenticar, soloAdministrador } = require('../middleware/auth');
router.get('/', c.listar);
router.get('/:id', c.obtener);
router.post('/', autenticar, soloAdministrador, c.crear);
router.put('/:id', autenticar, soloAdministrador, c.actualizar);
router.delete('/:id', autenticar, soloAdministrador, c.eliminar);
module.exports = router;
