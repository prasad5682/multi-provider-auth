const authService = require("../services/auth.service");

exports.register = async(req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await authService.register(name, email, password);

        return res.status(201).json(user);
    } catch (error) {
        return res.status(error.status || 500).json({
            message: error.message || "Internal Server Error",
        });
    }
};
exports.login = async(req, res) => {
    try {
        const { email, password } = req.body;

        const tokens = await authService.login(email, password);

        return res.status(200).json(tokens);
    } catch (error) {
        return res.status(error.status || 500).json({
            message: error.message || "Internal Server Error",
        });
    }
};

exports.refresh = async(req, res) => {
    try {
        const { refreshToken } = req.body;

        const token = await authService.refresh(refreshToken);

        return res.status(200).json(token);
    } catch (error) {
        return res.status(error.status || 500).json({
            message: error.message,
        });
    }
};