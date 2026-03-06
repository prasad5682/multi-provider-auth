const rateLimit = require("express-rate-limit");

exports.authLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 10, // limit each IP to 10 requests per window
    standardHeaders: true, // send rate limit headers
    legacyHeaders: false,
    message: {
        message: "Too many requests, please try again later."
    },
});