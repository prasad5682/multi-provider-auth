const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const { authLimiter } = require("../middleware/rateLimit.middleware");
const passport = require("../config/passport");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");

router.post("/register", authLimiter, authController.register);
router.post("/login", authLimiter, authController.login);
router.post("/refresh", authController.refresh);
// Google
router.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// router.get(
//     "/google/callback",
//     passport.authenticate("google", { session: false }),
//     (req, res) => {
//         const accessToken = generateAccessToken(req.user);
//         const refreshToken = generateRefreshToken(req.user);
//         res.json({ accessToken, refreshToken });
//     }
// );
router.get(
    "/google/callback",
    passport.authenticate("google", { session: false }),
    (req, res) => {
        const accessToken = generateAccessToken(req.user);
        const refreshToken = generateRefreshToken(req.user);

        res.redirect(
            `http://localhost:3000/oauth-success?accessToken=${accessToken}&refreshToken=${refreshToken}`
        );
    }
);
// GitHub
router.get(
    "/github",
    passport.authenticate("github", { scope: ["user:email"] })
);

// router.get(
//     "/github/callback",
//     passport.authenticate("github", { session: false }),
//     (req, res) => {
//         const accessToken = generateAccessToken(req.user);
//         const refreshToken = generateRefreshToken(req.user);
//         res.json({ accessToken, refreshToken });
//     }
// );
router.get(
    "/github/callback",
    passport.authenticate("github", { session: false }),
    (req, res) => {
        const accessToken = generateAccessToken(req.user);
        const refreshToken = generateRefreshToken(req.user);

        res.redirect(
            `http://localhost:3000/oauth-success?accessToken=${accessToken}&refreshToken=${refreshToken}`
        );
    }
);

module.exports = router;