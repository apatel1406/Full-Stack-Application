import { Router } from "express";
import {
    listCourses,
    createCourses,
    updateCourse,
    removeCourse,
    toggleCourse,
    getCourseById,
} from "../controllers/Course.js";

const router = Router();

router.get("/", listCourses);
router.get("/:id", getCourseById);
router.post("/", createCourses);
router.put("/:id", updateCourse);
router.patch("/:id", toggleCourse);
router.delete("/:id", removeCourse);

export default router;