const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { addUserModel, findUserByEmail } = require("../models/userloginmodel");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

async function registerUser(req, res, successMessage = "User registered successfully") {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({ message: "Request body must be an object" });
    }

    const { name, email, password } = body;
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length > 100 || !emailRegex.test(cleanEmail)) {
        return res.status(400).json({ message: "Please provide a valid name and email" });
    }
    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            message: "Password must be at least 8 characters and contain a letter and a number"
        });
    }

    try {
        const user = await addUserModel(cleanName, cleanEmail, password);
        return res.status(201).json({ message: successMessage, user });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ message: "An account with this email already exists" });
        }
        console.error("Registration error:", error);
        return res.status(500).json({ message: "Unable to register user" });
    }
}

async function User(req, res) {
    return registerUser(req, res);
}

async function Login(req, res) {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({ message: "Request body must be an object" });
    }

    const { email, password } = body;
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!emailRegex.test(cleanEmail)) {
        return res.status(400).json({ message: "Please provide a valid email" });
    }

    try {
        const user = await findUserByEmail(cleanEmail);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            console.error("JWT_SECRET is not configured");
            return res.status(500).json({ message: "Authentication is not configured" });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            secret,
            { expiresIn: "1d" }
        );
        return res.status(200).json({
            message: "Login successful",
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Unable to log in" });
    }
}

module.exports = { User, Login, registerUser };
