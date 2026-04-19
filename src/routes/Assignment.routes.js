import { Router } from "express";

import {listAssignments, createAssignments, removeAssignment, toggleAssignment, getAssignmentById,} from "../controllers/Assignment.js";

const router = Router();

router.get("/", listAssignments);
router.get("/:id", getAssignmentById);
router.post("/", createAssignments);
router.patch("/:id", toggleAssignment);
router.delete("/:id", removeAssignment);
export default router;