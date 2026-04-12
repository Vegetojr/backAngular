const express = require('express');
const router = express.Router();
const alumnosController = require('../controllers/alumnos.controller');
const verifyToken = require('../middlewares/auth.middleware');




router.get('/', verifyToken, alumnosController.getAlumnos);
router.get('/:id', verifyToken, alumnosController.getAlumno);
router.post('/', verifyToken, alumnosController.createAlumno);
router.put('/:id', verifyToken, alumnosController.updateAlumno);
router.delete('/:id', verifyToken, alumnosController.deleteAlumno);

module.exports = router;