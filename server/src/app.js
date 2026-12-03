import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

import { errorHandler } from "./middleware/error.middleware.js";
import authRoutes from "./modules/auth/auth.route.js";
import usersRoutes from "./modules/users/users.routes.js";
import studentProfileRoutes from "./modules/student-profile/student-profile.routes.js";
import resumeRoutes from "./modules/resumes/resume.routes.js";

app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CareerHike API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/student-profile", studentProfileRoutes);
app.use("/api/resumes", resumeRoutes);

// error handling
app.use(errorHandler);

export default app;
