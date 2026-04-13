const express = require('express')
const router=express.Router()
const authController= require('../controllers/auth.controlles')
const verifyToken= require("../middlewares/auth.middleware")



router.post('/login',authController.login);
router.post('/register',authController.register);
router.get("/users",verifyToken,authController.getUsers);
router.get("/user/:id",authController.getUserId);
router.put("/user/:id", verifyToken, authController.updateUser);
router.post("/ia", authController.ai);
router.delete("/user/:id", verifyToken, authController.deleteUser);

module.exports = router;