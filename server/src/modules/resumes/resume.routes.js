import { Router } from "express";

import { protect } from "../auth/auth.middleware.js";
import {
  createResumeController,
  getUserResumesController,
  getResumeByIdController,
  updateResumeController,
  deleteResumeController,
} from "./resume.controller.js";

import { createResumeSchema, updateResumeSchema } from "./resume.validation.js";

const router = Router();

function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.flatten().fieldErrors,
      });
    }

    req.body = result.data;
    next();
  };
}

router.post(
  "/",
  protect,
  validateBody(createResumeSchema),
  createResumeController,
);

router.get("/", protect, getUserResumesController);

router.get("/:resumeId", protect, getResumeByIdController);

router.patch(
  "/:resumeId",
  protect,
  validateBody(updateResumeSchema),
  updateResumeController,
);

router.delete("/:resumeId", protect, deleteResumeController);

export default router;
