
const pool = require("../db");

async function ownerRequestmodel(userId, businessName, category, address, city) {
    const result = await pool.query(
        `INSERT INTO "OwnerRequest"
        ("userId", "businessName", category, address, city, "updatedAt")
        VALUES ($1, $2, $3, $4, $5, NOW())
        RETURNING id, "userId", "businessName", category, address, city, status, "createdAt", "updatedAt"`,
        [userId, businessName, category, address, city]
    );

    return result.rows[0];
}

module.exports = { ownerRequestmodel };
