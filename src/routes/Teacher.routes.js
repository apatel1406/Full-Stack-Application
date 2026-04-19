import { Router } from "express";

import {listTeachers, createTeacher, removeTeacher, toggleTeacher, getTeacherById} from "../controllers/Teacher.js";

const router = Router();

router.get("/", listTeachers);
router.get("/:id", getTeacherById);
router.post("/", createTeacher);
router.patch("/:id", toggleTeacher);
router.delete("/:id", removeTeacher);
export default router;