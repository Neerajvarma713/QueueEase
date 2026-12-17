const generateToken = require("./generateToken.js");

const testGenerateToken = () => {
    const userId = "12345";
    const role = "CUSTOMER";
    const token = generateToken(userId, role);
    console.log("Generated Token:", token);
}

testGenerateToken();