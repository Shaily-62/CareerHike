import {
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
} from "./resume.service.js";

export async function createResumeController(req, res, next) {
  try {
    const resume = await createResume(req.user.userId, req.body);

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserResumesController(req, res, next) {
  try {
    const resumes = await getUserResumes(req.user.userId);

    res.json({
      success: true,
      resumes,
    });
  } catch (error) {
    next(error);
  }
}

export async function getResumeByIdController(req, res, next) {
  try {
    const resume = await getResumeById(req.user.userId, req.params.resumeId);

    res.json({
      success: true,
      resume,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateResumeController(req, res, next) {
  try {
    const resume = await updateResume(
      req.user.userId,
      req.params.resumeId,
      req.body,
    );

    res.json({
      success: true,
      message: "Resume updated successfully",
      resume,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteResumeController(req, res, next) {
  try {
    await deleteResume(req.user.userId, req.params.resumeId);

    res.json({
      success: true,
      message: "Resume deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}
