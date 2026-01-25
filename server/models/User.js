const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type:String,
        required:true,
        trim:true
    },
    lastName: {
        type:String,
        required:true,
        trim:true
    },
    email: {
        type:String,
        required:true,
        trim:true
    },
    password: {
        type:String,
        required:true
    },
    additionalDetails: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Profile"
    },
    invoices: [{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Invoices"
    }],
    expenses: [{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Expenses"
    }],
    image: {
        type: String
    }
})

module.exports = mongoose.model("User", userSchema);