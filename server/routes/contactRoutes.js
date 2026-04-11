import express from "express";
import { createContact , getAllContacts} from "../controllers/contactController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", createContact);

router.get("/", protect, adminOnly, getAllContacts);

export default router;