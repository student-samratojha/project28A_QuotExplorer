const router = require("express").Router();
const quoteController = require("../controllers/quote.controller");
const { isLoggedIn, isAdmin } = require("../middlewares/auth.middleware");
router.get("/", isLoggedIn, quoteController.getQuotes);
router.post("/add", isLoggedIn, isAdmin, quoteController.addQuote);
router.post("/delete", isLoggedIn, isAdmin, quoteController.deleteQuote);
router.post("/download", isLoggedIn, quoteController.downloadQuote);
router.post("/download/delete/:id", isLoggedIn, quoteController.removeDownload);
module.exports = router;
