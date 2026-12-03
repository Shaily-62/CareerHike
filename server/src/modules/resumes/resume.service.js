
import Resume from "./resume.model.js";

export async function createResume(userId, data) {
  return Resume.create({
    user: userId,
    title: data.title || "My Resume",
    template: data.template || "placeholder",
    content: data.content || {},
  });
}

export async function getUserResumes(userId) {
  return Resume.find({ user: userId }).sort({ updatedAt: -1 });
}

export async function getResumeById(userId, resumeId) {
  const resume = await Resume.findOne({
    _id: resumeId,
    user: userId,
  });

  if (!resume) {
    const error = new Error("Resume not found");
    error.statusCode = 404;
    throw error;
  }

  return resume;
}

export async function updateResume(userId, resumeId, data) {
  const resume = await Resume.findOneAndUpdate(
    { _id: resumeId, user: userId },
    { $set: data },
    { new: true, runValidators: true }
  );

  if (!resume) {
    const error = new Error("Resume not found");
    error.statusCode = 404;
    throw error;
  }

  return resume;
}

export async function deleteResume(userId, resumeId) {
  const resume = await Resume.findOneAndDelete({
    _id: resumeId,
    user: userId,
  });

  if (!resume) {
    const error = new Error("Resume not found");
    error.statusCode = 404;
    throw error;
  }

  return resume;
}
