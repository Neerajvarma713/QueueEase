const { ownerRequestmodel } = require("../models/ownerrequestmodel");
const pool = require("../db");

async function OwnerRequest(req, res) {
    if (!req.user || !Number.isInteger(req.user.id) || req.user.id <= 0) {
        return res.status(401).json({ message: "Authentication required" });
    }

    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({ message: "Request body must be an object" });
    }

    const { businessName, category, address, city } = body;
    const fields = { businessName, category, address, city };
    for (const [key, value] of Object.entries(fields)) {
        if (typeof value !== "string" || !value.trim()) {
            return res.status(400).json({
                message: `${key} is required and must be a non-empty string`
            });
        }
    }

    const cleanBusinessName = businessName.trim();
    const cleanCategory = category.trim();
    const cleanAddress = address.trim();
    const cleanCity = city.trim();

    if (
        cleanBusinessName.length > 100 ||
        cleanCategory.length > 50 ||
        cleanAddress.length > 255 ||
        cleanCity.length > 100
    ) {
        return res.status(400).json({
            message: "One or more fields exceed the maximum allowed length"
        });
    }

    const businessNameRegex = /^[a-zA-Z0-9\s&'.,()-]+$/;
    const categoryRegex = /^[a-zA-Z\s&-]+$/;
    const addressRegex = /^[a-zA-Z0-9\s,.'/#()-]+$/;
    const cityRegex = /^[a-zA-Z\s.'-]+$/;

    if (!businessNameRegex.test(cleanBusinessName)) {
        return res.status(400).json({ message: "Please provide a valid business name" });
    }
    if (!categoryRegex.test(cleanCategory)) {
        return res.status(400).json({ message: "Please provide a valid category" });
    }
    if (!addressRegex.test(cleanAddress)) {
        return res.status(400).json({ message: "Please provide a valid address" });
    }
    if (!cityRegex.test(cleanCity)) {
        return res.status(400).json({ message: "Please provide a valid city" });
    }

    try {
        const userId = req.user.id;
        const existingRequest = await pool.query(
            `SELECT id FROM "OwnerRequest"
             WHERE "userId" = $1
             AND LOWER(TRIM("businessName")) = LOWER($2)
             AND status = 'PENDING'`,
            [userId, cleanBusinessName]
        );

        if (existingRequest.rows.length > 0) {
            return res.status(409).json({ message: "Owner request already exists" });
        }

        const ownerRequest = await ownerRequestmodel(
            userId,
            cleanBusinessName,
            cleanCategory,
            cleanAddress,
            cleanCity
        );

        return res.status(201).json({
            message: "Owner request added successfully",
            ownerRequest
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ message: "Owner request already exists" });
        }
        console.error("Owner request error:", error);
        return res.status(500).json({ message: "Error adding owner request" });
    }
}

module.exports = { OwnerRequest };
