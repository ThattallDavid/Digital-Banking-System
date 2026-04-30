const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required: true,
    },
    receiver: { 
        type: String, 
        required: true },
    transactionID: { 
        type: String },
    type: { type: String, 
        enum: ["transfer", "receive", "intra", "inter"] },
    amount: { 
        type: Number, 
        required: true },
    from: { 
        type: String },
    to: { 
        type: String },
    status: { 
        type: String, 
        required: true },
    reference: { 
        type: String },
    narration: { 
        type: String },
}, 


{ timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);