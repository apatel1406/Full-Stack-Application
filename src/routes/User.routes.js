import { Router } from "express";
import {
    listUsers,
    createUser,
    updateUser,
    removeUser,
    toggleUser,
    getUserById,
} from "../controllers/User.js";

const router = Router();

router.get("/", listUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.patch("/:id", toggleUser);
router.delete("/:id", removeUser);

export default router;