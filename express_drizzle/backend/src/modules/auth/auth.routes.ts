import { authController } from "./auth.controller";
import { validate } from "@/middleware/validation.middleware";
import { loginSchema,loginWithGoogleSchema, logoutSchema, refreshTokenSchema, registerSchema } from "./auth.validation";
import { Router } from "express";

const router = Router();

router.post("/login", validate({ body: loginSchema }), authController.login);
router.post("/register", validate({ body: registerSchema }), authController.register);
router.post("/google", validate({ body: loginWithGoogleSchema }), authController.googleAuth);
router.post("/logout", validate({ body: logoutSchema }), authController.logout);
router.post("/refresh", validate({ body: refreshTokenSchema }), authController.refreshToken);

export default router;  