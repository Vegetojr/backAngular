const express = require('express');
const router = express.Router();
const maestrosController = require('../controllers/maestros.controller');
const verifyToken = require('../middlewares/auth.middleware');


router.get('/', verifyToken, maestrosController.getMaestros);
router.get('/:id', verifyToken, maestrosController.getMaestro);
router.post('/', verifyToken, maestrosController.createMaestro);
router.put('/:id', verifyToken, maestrosController.updateMaestro);
router.delete('/:id', verifyToken, maestrosController.deleteMaestro);

module.exports = router;