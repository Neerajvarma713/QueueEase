
const pool = require("../db");

async function ownermodel(id) {
    if (!Number.isInteger(id) || id <= 0) {
        throw new TypeError("User id must be a positive integer");
    }

    const result = await pool.query(
        `UPDATE "User"
         SET role = $1
         WHERE id = $2
         RETURNING id, name, email, role`,
        ["OWNER", id]
    );

    return result.rows[0] || null;
}

module.exports = { ownermodel };
