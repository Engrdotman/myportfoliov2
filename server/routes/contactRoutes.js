import express from "express";
const router = express.Router();

const submissions = new Map();
const contactRateLimit = (req, res, next) => {
  const now = Date.now();
  const key = req.ip;
  const recent = (submissions.get(key) || []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 5) return res.status(429).json({ success: false, error: "Too many messages. Please try again later." });
  recent.push(now);
  submissions.set(key, recent);
  next();
};

import { submitContact, getAllContacts, getContact } from "../controllers/contactController.js";

//route to get all contacts
router.get("/contact", getAllContacts);

//route to get a single contact
router.get("/contact/:id", getContact);

//route to submit contact
router.post("/contact", contactRateLimit, submitContact);

export default router;
