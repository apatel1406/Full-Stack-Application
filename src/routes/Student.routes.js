import { Router } from "express";

import {listStudent, createStudent, removeStudent, toggleStudent, getStudentById} from "../controllers/Student.js";

const router = Router();

router.get("/", listStudent);
router.get("/:id", getStudentById);
router.post("/", createStudent);
router.patch("/:id", toggleStudent);
router.delete("/:id", removeStudent);
export default router;