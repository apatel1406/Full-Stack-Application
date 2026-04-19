import { Router } from "express";

import {listGrades, createGrades, removeGrade, toggleGrade, getGradeById,} from "../controllers/Grade.js";

const router = Router();

router.get("/", listGrades);
router.get("/:id", getGradeById);
router.post("/", createGrades);
router.patch("/:id", toggleGrade);
router.delete("/:id", removeGrade);
export default router;