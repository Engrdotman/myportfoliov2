import pool from "../db/db.js";

// Function to insert a contact message
export const createContact = async (name, email, subject, message) => {
  const result = await pool.query(
    `INSERT INTO contacts (name, email, subject, message) VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, email, subject, message]
  );
  return result.rows[0];
};

//function to get all contacts
export const getAllContacts = async () => {
  const result = await pool.query(`SELECT * FROM contacts`);
  return result.rows;
};

//function to get a single contact
export const getContact = async (id) => {
  const result = await pool.query(`SELECT * FROM contacts WHERE id = $1`, [id]);
  return result.rows[0];
};
