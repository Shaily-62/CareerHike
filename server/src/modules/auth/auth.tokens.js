import jwt from "jsonwebtoken";
import { createHash } from "node:crypto";

export function createAccessToken(user) {
  return jwt.sign(
    {
      userId: user._id.toString(),
      role: user.role,
    },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "15m" },
  );
}

export function createRefreshToken(user) {
  return jwt.sign(
    {
      userId: user._id.toString(),
      tokenType: "refresh",
    },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" },
  );
}

export function hashRefreshToken(token) {
  return createHash("sha256").update(token).digest("hex");
}
