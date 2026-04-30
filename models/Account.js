const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true,
    },
    accountNumber: { 
        type: String, 
        required: true },
    bankName: { 
        type: String },
    bankCode: { 
        type: String },
    accountBalance: { 
        type: Number, 
        default: 15000 },
}, 

{ timestamps: true });

module.exports = mongoose.model("Account", accountSchema);