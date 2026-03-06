const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");
const jwt = require("jsonwebtoken");
const validator = require("validator");

exports.register = async(name, email, password) => {
    if (!name || !email || !password) {
        const error = new Error("All fields are required");
        error.status = 400;
        throw error;
    }

    if (!validator.isEmail(email)) {
        const error = new Error("Invalid email format");
        error.status = 400;
        throw error;
    }

    if (password.length < 8) {
        const error = new Error("Password must be at least 8 characters");
        error.status = 400;
        throw error;
    }
    if (password.length < 8) {
        const error = new Error("Password must be at least 8 characters");
        error.status = 400;
        throw error;
    }

    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        const error = new Error("User already exists");
        error.status = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password_hash: hashedPassword,
        },
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
};
exports.login = async(email, password) => {
    if (!email || !password) {
        const error = new Error("Email and password are required");
        error.status = 400;
        throw error;
    }

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user || !user.password_hash) {
        const error = new Error("Invalid credentials");
        error.status = 401;
        throw error;
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordValid) {
        const error = new Error("Invalid credentials");
        error.status = 401;
        throw error;
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return { accessToken, refreshToken };
};

exports.refresh = async(refreshToken) => {
    if (!refreshToken) {
        const error = new Error("Refresh token required");
        error.status = 401;
        throw error;
    }

    try {
        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
        });

        if (!user) {
            const error = new Error("Invalid refresh token");
            error.status = 401;
            throw error;
        }

        const newAccessToken = generateAccessToken(user);

        return { accessToken: newAccessToken };
    } catch (err) {
        const error = new Error("Invalid or expired refresh token");
        error.status = 401;
        throw error;
    }
};