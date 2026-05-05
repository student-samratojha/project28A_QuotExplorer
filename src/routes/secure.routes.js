const router = require("express").Router();
const secureController = require("../controllers/secure.controller");
const { isLoggedIn, isAdmin } = require("../middlewares/auth.middleware");
router.get("/admin", isLoggedIn, isAdmin, secureController.getAdminDashboard);
router.get("/user", isLoggedIn, secureController.getUserDashboard);
router.post("/delete", isLoggedIn, isAdmin, secureController.deleteUser);
module.exports = router;
