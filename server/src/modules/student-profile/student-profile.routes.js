import { Router } from "express";

import {
  getMyStudentProfile,
  updateMyStudentProfile,
} from "./student-profile.controller.js";

import { protect } from "../auth/auth.middleware.js";

const router = Router();

router.get("/me", protect, getMyStudentProfile);
router.patch("/me", protect, updateMyStudentProfile);

export default router;
