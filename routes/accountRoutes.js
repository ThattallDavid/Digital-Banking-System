const express = require("express");
const router = express.Router();

const { 
    createAccount, 
    getBalance, 
    handleNameEnquiry } = require("../controllers/accountController");
const protect = require("../middleware/auth");

router.post("/create", protect, createAccount);
router.get("/balance", protect, getBalance);
router.get("/name-enquiry/:accountNumber", protect, handleNameEnquiry);

module.exports = router;