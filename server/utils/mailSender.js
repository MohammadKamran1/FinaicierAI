const nodemailer = require('nodemailer');

require('dotenv').config();

exports.sendMail = async(email,title,body) => {
    try{
        let transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            auth:{
                user: process.env.MAIL_USER,
                pass: proces.env.MAIL_PASS
            }
        });

        let info = transporter.sendMail({
            from: `Financier || by - Kamran`,
            to: `${email}`,
            subject: `${title}`,
            html: `${body}`
        });

        return info;
    }
    catch(error){
        console.log("Unable to send mail")
        return res.status(500).json({
            success:false,
            error:error.message,
            message:"Internal Server Error"
        })
    }
}