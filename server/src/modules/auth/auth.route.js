import { Router } from "express";
import { signup, login, refresh , logout} from "./auth.controller.js";

import { protect } from "./auth.middleware.js";
const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", protect, logout);

export default router;
