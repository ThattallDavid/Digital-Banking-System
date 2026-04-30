
const Customer = require("../models/Customer");
const Account = require("../models/Account");
const nibssService = require("../services/nibssService");

const createAccount = async (req, res) => {
    try {
        if (!req.customer.isVerified) {
            return res.status(400).json({ message: "Please verify your BVN or NIN first" });
        }

        const existingAccount = await Account.findOne({ customer: req.customer._id });
        if (existingAccount) {
            return res.status(400).json({ message: "Customer already has an account" });
        }

        const freshCustomer = await Customer.findById(req.customer._id);
        const kycType = freshCustomer.kycType;
        const kycID = freshCustomer.kycID;
        const dob = freshCustomer.dob || req.body.dob;

        let accountData;
        try {
            const nibssAccount = await nibssService.createAccount({ kycType, kycID, dob });
            accountData = nibssAccount.account;
        } catch (error) {
            if (error.response?.data?.message?.toLowerCase().includes("already linked")) {
                const allAccounts = await nibssService.getAccounts();
                const found = allAccounts.accounts.find(acc => acc.kycID === kycID);
                if (!found) {
                    return res.status(400).json({ message: "Account exists on NIBSS but could not be retrieved" });
                }
                accountData = found;
            } else {
                throw error;
            }
        }

        const account = await Account.create({
            customer: req.customer._id,
            accountNumber: accountData.accountNumber,
            bankName: accountData.accountName || accountData.bankName,
            bankCode: accountData.bankCode,
            accountBalance: accountData.balance || 15000,
        });

        await Customer.findByIdAndUpdate(req.customer._id, {
            accountCreated: true,
        });

        res.status(201).json({
            message: "Account Created Successfully",
            accountNumber: account.accountNumber,
            bankName: account.bankName,
            balance: account.accountBalance,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

const getBalance = async (req, res) => {
    try {
        const account = await Account.findOne({ customer: req.customer._id });
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }

        const balance = await nibssService.getBalance(account.accountNumber);
        res.status(200).json({ message: "Account balance retrieved", balance });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

const handleNameEnquiry = async (req, res) => {
    try {
        const { accountNumber } = req.params;
        const data = await nibssService.nameEnquiry(accountNumber);
        return res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: "Name enquiry failed", error: error.message });
    }
};

module.exports = { 
    createAccount, 
    getBalance, 
    handleNameEnquiry};
