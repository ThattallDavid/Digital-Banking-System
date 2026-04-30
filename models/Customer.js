const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const customerSchema = new mongoose.Schema({
    firstName: { 
        type: String, 
        required: true },
    lastName: { 
        type: String, 
        required: true },
    email: { 
        type: String, 
        required: true, 
        unique: true },
    password: { 
        type: String, 
        required: true },
    phone: { 
        type: String },
    kycID: { 
        type: String },
    kycType: { 
        type: String, 
        enum: ["bvn", "nin"] },
    bvn: { 
        type: String },
    nin: { 
        type: String },
    dob: { 
        type: String },
    isVerified: { 
        type: Boolean, 
        default: false },
    accountCreated: { 
        type: Boolean, 
        default: false },
}, 

{ timestamps: true });

customerSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 8);
});

module.exports = mongoose.model("Customer", customerSchema);