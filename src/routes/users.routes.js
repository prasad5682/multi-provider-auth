const express = require("express");
const router = express.Router();
const usersController = require("../controllers/users.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { requireAdmin } = require("../middleware/rbac.middleware");

router.get("/me", authenticate, usersController.getMe);
router.patch("/me", authenticate, usersController.updateMe);
router.get("/", authenticate, requireAdmin, usersController.getAllUsers);

module.exports = router;