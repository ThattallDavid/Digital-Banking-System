

const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const NIBSS_BASE_URL = process.env.NIBSS_BASE_URL;

const getNibssToken = async () => {
    const response = await axios.post(`${NIBSS_BASE_URL}/api/auth/token`, {
        apiKey: process.env.NIBSS_API_KEY,
        apiSecret: process.env.NIBSS_API_SECRET,
    });
    return response.data.token;
};

const validateBvn = async (bvn) => {
    const token = await getNibssToken();
    const response = await axios.post(
        `${NIBSS_BASE_URL}/api/validateBvn`,
        { bvn },
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};

const validateNin = async (nin) => {
    const token = await getNibssToken();
    const response = await axios.post(
        `${NIBSS_BASE_URL}/api/validateNin`,
        { nin },
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};


const insertNin = async ({ firstName, lastName, dob, nin }) => {
    const token = await getNibssToken();
    try {
        const response = await axios.post(
            `${NIBSS_BASE_URL}/api/insertNin`,
            { firstName, lastName, dob, nin },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Insert NIN response:", response.data);
        return response.data;
    } catch (error) {
        console.error("Insert NIN error:", error.response?.data);
        throw error;
    }
};

const createAccount = async ({ kycType, kycID, dob }) => {
    const token = await getNibssToken();
    console.log("Creating account with:", { kycType, kycID, dob });
    try {
        const response = await axios.post(
            `${NIBSS_BASE_URL}/api/account/create`,
            { kycType, kycID, dob },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Account creation response:", response.data);
        console.log("Full NIBSS response:", JSON.stringify(response.data));
        return response.data;
    } catch (error) {
        console.error("Account creation error:", error.response?.data);
        throw error;
    }
};



// const createAccount = async ({ kycType, kycID, dob }) => {
//     const token = await getNibssToken();
//     const response = await axios.post(
//         `${NIBSS_BASE_URL}/api/account/create`,
//         { kycType, kycID, dob },
//         { headers: { Authorization: `Bearer ${token}` } }
//     );
//     return response.data;
// };

const nameEnquiry = async (accountNumber) => {
    const token = await getNibssToken();
    const response = await axios.get(
        `${NIBSS_BASE_URL}/api/account/name-enquiry/${accountNumber}`,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};

const transfer = async ({ from, to, amount }) => {
    const token = await getNibssToken();
    console.log("Transfer details:", { from, to, amount });
    try {
        const response = await axios.post(
            `${NIBSS_BASE_URL}/api/transfer`,
            { from, to, amount },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Transfer response:", response.data);
        return response.data;
    } catch (error) {
        console.error("Transfer error:", error.response?.data);
        throw error;
    }
};


const getBalance = async (accountNumber) => {
    const token = await getNibssToken();
    const response = await axios.get(
        `${NIBSS_BASE_URL}/api/account/balance/${accountNumber}`,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};

const getTransaction = async (transactionId) => {
    const token = await getNibssToken();
    const response = await axios.get(
        `${NIBSS_BASE_URL}/api/transaction/${transactionId}`,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};

const getAccounts = async () => {
    const token = await getNibssToken();
    const response = await axios.get(
        `${NIBSS_BASE_URL}/api/accounts`,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};



module.exports = {
    validateBvn,
    validateNin,
    insertNin,
    createAccount,
    nameEnquiry,
    transfer,
    getBalance,
    getTransaction,
    getAccounts
};