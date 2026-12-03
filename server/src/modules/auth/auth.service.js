import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./user.model.js";
import {
  createAccessToken,
  createRefreshToken,
  hashRefreshToken,
} from "./auth.tokens.js";

function createSession(user) {
  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);

  return { accessToken, refreshToken };
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function signupUser(data) {
  const email = data.email.toLowerCase();

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  const user = await User.create({
    name: data.name,
    email,
    passwordHash,
    role: data.role,
  });

  const session = createSession(user);

  user.refreshTokenHash = hashRefreshToken(session.refreshToken);
  await user.save();

  return {
    accessToken: session.accessToken,
    refreshToken: session.refreshToken,
    user: publicUser(user),
  };
}

export async function loginUser(data) {
  const email = data.email.toLowerCase();

  const user = await User.findOne({ email });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const passwordMatches = await bcrypt.compare(
    data.password,
    user.passwordHash,
  );

  if (!passwordMatches) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const session = createSession(user);

  user.refreshTokenHash = hashRefreshToken(session.refreshToken);
  await user.save();

  return {
    accessToken: session.accessToken,
    refreshToken: session.refreshToken,
    user: publicUser(user),
  };
}

export async function refreshSession(token) {
  if (!token) {
    const error = new Error("Refresh token required");
    error.statusCode = 401;
    throw error;
  }

  let payload;

  try {
    payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch {
    const error = new Error("Invalid or expired refresh token");
    error.statusCode = 401;
    throw error;
  }

  if (payload.tokenType !== "refresh") {
    const error = new Error("Invalid refresh token");
    error.statusCode = 401;
    throw error;
  }

  const user = await User.findById(payload.userId);

  if (
    !user ||
    !user.refreshTokenHash ||
    user.refreshTokenHash !== hashRefreshToken(token)
  ) {
    const error = new Error("Refresh token has been revoked");
    error.statusCode = 401;
    throw error;
  }

  // Rotate: replace the old refresh token with a new one.
  const session = createSession(user);

  user.refreshTokenHash = hashRefreshToken(session.refreshToken);
  await user.save();

  return {
    accessToken: session.accessToken,
    refreshToken: session.refreshToken,
    user: publicUser(user),
  };
}

export async function logoutUser(userId, refreshToken) {
  if (!refreshToken) return;

  const user = await User.findById(userId);

  if (!user) return;

  const tokenHash = hashRefreshToken(refreshToken);

  if (user.refreshTokenHash === tokenHash) {
    user.refreshTokenHash = null;
    await user.save();
  }
}