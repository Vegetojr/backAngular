const express = require('express')
const router=express.Router()
const authController= require('../controllers/auth.controlles')
const verifyToken= require("../middlewares/auth.middleware")



router.post('/login',authController.login);
router.post('/register',authController.register);
router.get("/users",verifyToken,authController.getUsers);
router.get("/user/:id",authController.getUserId);
router.put("/updateEmail/:id/:email",authController.updateEmail)
router.post("/ia", verifyToken, authController.ai);

module.exports = router;