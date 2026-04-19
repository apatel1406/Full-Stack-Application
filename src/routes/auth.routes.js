import { Router } from "express";
import { validateBody } from "../middleware/validate.middleware.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";
import * as authController from "../controllers/auth.controller.js";

const router = Router();

router.post(
    "/login",
    validateBody(["user_email", "user_password"]),
    authController.login
);

router.post(
    "/register",
    requireAuth,
    requireRole(3),
    validateBody(["user_first_name", "user_last_name", "user_email", "user_password", "role_id"]),
    authController.register
);

router.post("/forgot-password", validateBody(["user_email"]), authController.forgotPassword);

router.post("/reset-password", validateBody(["token", "newPassword"]), authController.resetPassword);

export default router;