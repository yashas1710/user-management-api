import express from "express";
import { getAllUsers, createUser } from "../controllers/userController.js";
import { validateSchema } from "../middlewares/validateSchema.js";
import { userSchema } from "../validation/userSchema.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", validateSchema(userSchema), createUser);

export default router;
