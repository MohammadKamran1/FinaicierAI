const mongoose = require('mongoose');
const { sendMail } = require('../utils/mailSender');

const otpSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    otp:{
        type:Number,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now(),
        expires: 5*60
    }
});

async function sendVerificationMail(email,otp){
    try{
        const mailResponse = await sendMail(email, "Verification Mail from Financier", otp);
        console.log("Email sent successfully", mailResponse);
    }
    catch(error){
        console.log("Error occured while sending mails", error);
        throw error;
    }
}

otpSchema.pre("save", async function(next){
    await sendVerificationMail(this.email, this.otp);
    next();
})

module.exports = mongoose.model("OTP", otpSchema);