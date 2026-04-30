const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const onboardingRoutes = require("./routes/onboardingRoutes");
const accountRoutes = require("./routes/accountRoutes");
const transferRoutes = require("./routes/transferRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Digital Banking System is running" });
});

app.use("/api/onboarding", onboardingRoutes);
app.use("/api/account", accountRoutes);
app.use("/api/transfer", transferRoutes);
app.use("/api/transaction", transactionRoutes);

module.exports = app;

