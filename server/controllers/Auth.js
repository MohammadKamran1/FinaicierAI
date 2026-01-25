const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const OTP = require('../models/OTP');
const otpGenerator = require('otp-generator');
const mailSender = require('../utils/mailSender');

exports.sendOtp = async(req,res) => {
    try{
        const {email} = req.body;

        const checkUserPresent = await User.findOne({email});

        if(checkUserPresent){
            return res.status(404).json({
                success:false,
                message:"User already exist"
            })
        }

        let otp = otpGenerator.generate(6, {
            upperCaseAlphabets:false,
            lowerCaseAlphabets:false,
            specialChars:false
        });

        console.log("Otp generated", otp);

        const checkOtp = await OTP.findOne({otp:otp});

        while(checkOtp){
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets:false,
                lowerCaseAlphabets:false,
                specialChars:false
            });
        }

        const otpPayload = {email,otp};

        const otpBody = await OTP.create(otpPayload);

        return res.status(200).json({
            success:true,
            otpBody,
            message:"OTP Sent Successfully"
        })

    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.signUp = async(req,res) => {
    try{
        const {firstName, lastName, email, password, confirmPassword, otp} = req.body;

        if(!firstName || !lastName || !email || !password || !confirmPassword || !otp){
            return res.status(404).json({
                success:false,
                message:"Please fill all details"
            })
        }

        if(password !== confirmPassword){
            return res.status(404).json({
                success:false,
                message:"Password should be same"
            })
        }

        const user = await User.findOne({email});

        if(user){
            return res.status(400).json({
                success:false,
                message:"user already exist"
            })
        }

        const recentOtp = await OTP.findOne({otp}).sort({createdAt:-1}).limit(1);
        console.log("recent otp", response);

        if(recentOtp.length === 0){
            return res.status(400).json({
                success:false,
                message:"OTP Not Found"
            })
        } else if(otp !== recentOtp.otp){
            return res.status(400).json({
                success:false,
                message:"Invalid OTP"
            })
        }

        let hashedPassword;
        try{
            hashedPassword = await bcrypt.hash(password, 10);
        }
        catch(error){
            return rs.status(404).json({
                success:false,
                error:error.message,
                message:"Unable to hash the password"
            })
        }

        const profileDetails = {
            gender: null,
            deateOfBirth: null,
            contact: null,
            about: null
        }

        const updatedUser = await User.create({
            firstName, 
            lastName, 
            password:hashedPassword, 
            email, 
            additionalDetails:profileDetails._id,
            image:`https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        });

        return res.status(200).json({
            success:true,
            updatedUser,
            message:"User Profile Created"
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
            message:"Internal Server Error"
        })
    }
}

exports.login = async(req,res) => {
    try{
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(404).json({
                success:false,
                message:"Please fill all the details"
            })
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User is not registered"
            })
        }

        const paylaod = {
            email: user.email,
            id: user.id
        }

        if(await bcrypt.compare(password, user.password)){
            const token = jwt.sign(paylaod, process.env.JWT_SECRET, {expiresIn:"2h"});

            user.token = token;
            user.password = undefined;

            const options = {
                expires: new Date( Date.now() + 3 * 24 * 60 * 60 * 1000 ),
                httpOnly: true
            }

            res.cookie("token", token, options).json({
                success:true,
                token,
                user,
                message:"User logged in Successfully"
            })

        } else{
            return res.status(401).json({
                success:false,
                message:"Incorrect Password"
            })
        }
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
            message:"Internal Server Error"
        })
    }
}

exports.changePassword = async(req,res) => {
    try{
        const userId = req.user.id;
        const {oldPassword, newPassword, confirmNewPassword} = req.body;

        if(!oldPassword || !newPassword || !confirmNewPassword){
            return res.status(401).json({
                success:false,
                message:"All fields are required"
            })
        }

        const user = await User.findById(userId);

        const isMatch = await bcrypt.compare(oldPassword, user.password);

        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:"Old password is incorrect"
            })
        }

        if(newPassword !== confirmNewPassword){
            return res.status(401).json({
                success:false,
                message:"Both Password Should be Same"
            })
        } else if(password.length <= 7){
            return res.status(401).json({
                success:false,
                message:"Password should be of 8 characters"
            })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        //update password in db
        const updatedPassword = await User.findByIdAndUpdate(userId, {$set: {password: hashedPassword}}, {new:true});

        //send mail
        const response = await mailSender(this.email, "Password Changed", "Password Changed Successfully");

        return res.status(200).json({
            success:false,
            updatedPassword,
            message:"Password Changed Successfully"
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            error:error.message,
            message:"Internal Server Error"
        })
    }
}