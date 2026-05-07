const { Router } = require('express');
const contatosController = require('../controllers/contatosController');
const validateContato = require('../middlewares/validateContato');
const validateId = require('../middlewares/validateId');

const router = Router();

router.post('/', validateContato, contatosController.create);
router.get('/', contatosController.list);
router.patch('/:id', validateId, validateContato, contatosController.update);
router.delete('/:id', validateId, contatosController.remove);

module.exports = router;
