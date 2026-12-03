import StudentProfile from "./student-profile.model.js";

export async function getStudentProfile(userId) {
  let profile = await StudentProfile.findOne({ user: userId });

  if (!profile) {
    profile = await StudentProfile.create({ user: userId });
  }

  return profile;
}

export async function updateStudentProfile(userId, data) {
  const profile = await StudentProfile.findOneAndUpdate(
    { user: userId },
    { $set: data },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  return profile;
}
