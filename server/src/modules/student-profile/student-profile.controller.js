import {
  getStudentProfile,
  updateStudentProfile,
} from "./student-profile.service.js";

import { updateStudentProfileSchema } from "./student-profile.validation.js";

export async function getMyStudentProfile(req, res, next) {
  try {
    const profile = await getStudentProfile(req.user.userId);

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateMyStudentProfile(req, res, next) {
  try {
    const validation = updateStudentProfileSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: validation.error.issues[0].message,
      });
    }

    const profile = await updateStudentProfile(
      req.user.userId,
      validation.data,
    );

    res.status(200).json({
      success: true,
      message: "Student profile updated successfully.",
      profile,
    });
  } catch (error) {
    next(error);
  }
}
