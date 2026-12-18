const express = require("express");
const router = express.Router();

const { login, addUser } = require("../controllers/authController.js");

router.post("/login", login);
router.post("/adduser", addUser);

module.exports = router;