const express = require("express");
const cors = require("cors");
const usersRoutes = require("./routes/users.routes");
const session = require("express-session");
const passport = require("./config/passport");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");

const app = express();
app.use(
    session({
        secret: "oauth-secret",
        resave: false,
        saveUninitialized: false,
    })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK" });
});
const errorHandler = require("./middleware/error.middleware");

app.use(errorHandler);

app.use("/api/auth", authRoutes);

app.use("/api/users", usersRoutes);

module.exports = app;