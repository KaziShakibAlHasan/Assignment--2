import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

router.post("/signup", authController.singnUp)
router.post("/login", authController.logIn)



export const authRouter = router;