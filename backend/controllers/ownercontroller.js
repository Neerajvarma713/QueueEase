const { registerUser } = require("./usercontroller");

async function Owner(req, res) {
    return registerUser(
        req,
        res,
        "Account created. Sign in and submit an owner request for approval."
    );
}

module.exports = { Owner };