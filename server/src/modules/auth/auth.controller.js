import { signupSchema, loginSchema } from "./auth.validation.js";
import {
  signupUser,
  loginUser,
  refreshSession,
  logoutUser,
} from "./auth.service.js";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function sendSession(res, session, status = 200) {
  res.cookie("refreshToken", session.refreshToken, refreshCookieOptions);

  return res.status(status).json({
    accessToken: session.accessToken,
    user: session.user,
  });
}

export async function signup(req, res, next) {
  const result = signupSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid signup details",
      errors: result.error.flatten().fieldErrors,
    });
  }

  try {
    const session = await signupUser(result.data);
    return sendSession(res, session, 201);
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid login details",
      errors: result.error.flatten().fieldErrors,
    });
  }

  try {
    const session = await loginUser(result.data);
    return sendSession(res, session);
  } catch (error) {
    next(error);
  }
}

export async function refresh(req, res, next) {
  try {
    const session = await refreshSession(req.cookies.refreshToken);
    return sendSession(res, session);
  } catch (error) {
    next(error);
  }
}

export async function logout(req, res, next) {
  try {
    await logoutUser(req.user.userId, req.cookies.refreshToken);

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/auth",
    });

    return res.json({
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
}

