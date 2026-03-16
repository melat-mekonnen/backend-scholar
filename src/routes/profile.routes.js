const express = require("express");
const { authMiddleware } = require("../middleware/authMiddleware");
const profileController = require("../controllers/profileController");

const router = express.Router();

router.use(authMiddleware);

router.post("/profile", profileController.create);
router.get("/profile", profileController.get);
router.put("/profile", profileController.update);

module.exports = router;

