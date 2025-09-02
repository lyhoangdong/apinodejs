const express = require("express");
const router = express.Router();
const ctrl = require("./user.controller");
const {
  authenticateToken,
  adminOnly,
  ownerOrAdmin,
} = require("../../middleware/auth.middleware");
const validate = require("../../middleware/validate.middleware");
const {
  registerSchema,
  loginSchema,
  updateSchema,
} = require("./user.validator");

// Public
router.post("/register", validate(registerSchema), ctrl.register);
router.post("/login", validate(loginSchema), ctrl.login);
router.post("/refresh-token", ctrl.refreshToken);
router.post("/logout", ctrl.logout);

// Admin tạo user
router.post(
  "/",
  authenticateToken,
  adminOnly,
  validate(registerSchema),
  ctrl.createUserByAdmin
);

// Protected
router.get("/", authenticateToken, adminOnly, ctrl.getUsers);
router.get("/:id", authenticateToken, ownerOrAdmin, ctrl.getUser);
router.put(
  "/:id",
  authenticateToken,
  ownerOrAdmin,
  validate(updateSchema),
  ctrl.updateUser
);
router.delete("/:id", authenticateToken, adminOnly, ctrl.deleteUser);

module.exports = router;
