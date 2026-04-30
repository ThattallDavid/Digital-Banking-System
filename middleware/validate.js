
const validateRegister = (req, res, next ) => {
    console.log("Register body", req.body);
    console.log("Body recieved:", req.body);
    console.log("Content-Type", req.headers["content-type"]);
    const {firstName, lastName, email, password, kycType, kycID, dob} = req.body;

    if (!firstName || !lastName || !email || !password || !kycType || !kycID || !dob) {
        return res.status(400).json({message: "All feilds are required"});
    }

    if (!["bvn", "nin"].includes(kycType.toLowerCase())) {
        return res.status(400).json({message: "KYC Must be BVN or NIN"});
    }

    next();
};

const validateTransfer = (req, res, next) => {
    const {to, amount} = req.body;

    if (!to || !amount) {
        return res.status(400).json({message: "To and Amount are required"});
    }

    if (amount <= 0) {
        return res.status(400).json({message: "Amount less than expected"});
    }
    next();
};

module.exports = {
    validateRegister, 
    validateTransfer};