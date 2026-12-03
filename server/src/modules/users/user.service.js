import User from "../auth/user.model.js";

export async function getCurrentUser(userId) {
  const user = await User.findById(userId).select("name email role createdAt");

  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export async function updateCurrentUser(userId, data) {
  const user = await User.findByIdAndUpdate(
    userId,
    { name: data.name },
    {
      new: true,
      runValidators: true,
    },
  ).select("name email role createdAt");

  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}


export function getMyProfile(accessToken) {
  return authRequest("/users/me", accessToken);
}

export function updateMyProfile(accessToken, data) {
  return authRequest("/users/me", accessToken, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}