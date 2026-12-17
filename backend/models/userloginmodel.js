const bcrypt = require("bcrypt");
const pool = require("../db");

async function addUserModel(name, email, password) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO "User" (name, email, password, role)
     VALUES ($1, $2, $3, 'CUSTOMER')
     RETURNING id, name, email, role`,
    [name, email, hashedPassword]
  );

  return result.rows[0];
}

async function findUserByEmail(email) {
  const result = await pool.query(
    `SELECT id, name, email, password, role
     FROM "User"
     WHERE email = $1`,
    [email]
  );
  return result.rows[0] || null;
}

module.exports = { addUserModel, findUserByEmail };