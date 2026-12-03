import { Router } from "express";
import { getMe,updateMe  } from "./users.controller.js";
import { protect } from "../auth/auth.middleware.js";


const router = Router();

router.get("/me", protect, getMe);
router.patch("/me", protect, updateMe);

export default router;
