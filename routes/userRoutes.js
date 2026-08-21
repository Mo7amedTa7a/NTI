import express from "express";

import { createUser, deleteUser } from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);
router.delete("/:id", deleteUser);

// router.get("/", getAllUsers);
// router.get("/:id", getUserById);
// router.put("/:id", updateUser);

export default router;
