import { createContact as createContactModel, getAllContacts as getAllContactsModel, getContact as getContactModel } from "../models/contactModel.js";
import { sendNotification, sendAutoReply } from "../utils/mailer.js";

export const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body;

    if (website) return res.status(200).json({ success: true });
    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanSubject = typeof subject === "string" ? subject.trim() : "";
    const cleanMessage = typeof message === "string" ? message.trim() : "";
    if (!cleanName || cleanName.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 254 || !cleanSubject || cleanSubject.length > 160 || !cleanMessage || cleanMessage.length > 5000) {
      return res.status(400).json({ success: false, error: "Please provide a valid name, email, subject, and message." });
    }

    const newContact = await createContactModel(cleanName, cleanEmail, cleanSubject, cleanMessage);

    // Send both emails
    await sendNotification({ name: cleanName, email: cleanEmail, subject: cleanSubject, message: cleanMessage });
    await sendAutoReply(cleanEmail, cleanName);

    res.status(201).json({ success: true, data: newContact });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getAllContacts = async (req, res) => {
    try {
        const contacts = await getAllContactsModel();
        res.status(200).json({ success: true, data: contacts });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } 
};

export const getContact = async (req, res) => {
    try {
        const contact = await getContactModel(req.params.id);
        res.status(200).json({ success: true, data: contact });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } 
};
