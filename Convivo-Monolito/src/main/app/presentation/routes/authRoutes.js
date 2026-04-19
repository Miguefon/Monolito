const express = require("express");
const router = express.Router();
const authController = require("../../infrastructure/Persistence/authController");

router.post("/login", authController.login);
router.get("/validarToken", authController.validarToken);

module.exports = router;