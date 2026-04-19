import express from 'express';
import cors from "cors";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import studentRoutes from "./routes/Student.routes.js";
import courseRoutes from "./routes/Course.routes.js";
import assignmentRoutes from "./routes/Assignment.routes.js";
import gradeRoutes from "./routes/Grade.routes.js";
import teacherRoutes from "./routes/Teacher.routes.js";
import userRoutes from "./routes/User.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { initDB } from './models/index.js';

export async function createApp(){
    await initDB();

    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use(logger);
    app.use("/auth", authRoutes);
    app.use("/students", studentRoutes);
    app.use("/courses", courseRoutes);
    app.use("/assignments", assignmentRoutes);
    app.use("/grades", gradeRoutes);
    app.use("/teachers", teacherRoutes);
    app.use("/users", userRoutes);

    app.use(errorHandler);

    return app;
}