const router = require("express").Router();
const authController = require("../controllers/auth.controller");
const { isLoggedIn } = require("../middlewares/auth.middleware");
router.get("/register", authController.register);
router.get("/login", authController.login);
router.post("/register", authController.postRegister);
router.post("/login", authController.postLogin);
router.get("/logout",isLoggedIn, authController.logout);
module.exports = router;