import { getCurrentUser } from "./user.service.js";
import { updateCurrentUser } from "./user.service.js";
import { updateProfileSchema } from "./users.validation.js";

export async function getMe(req, res, next) {
  try {
    const user = await getCurrentUser(req.user.userId);

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
}


export async function updateMe(req, res, next) {
  try {
    const result = updateProfileSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: result.error.issues[0].message,
      });
    }

    const user = await updateCurrentUser(
      req.user.userId,
      result.data
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user,
    });
  } catch (error) {
    next(error);
  }
}