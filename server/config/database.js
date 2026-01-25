const mongoose = require('mongoose');

require('dotenv').config();

exports.connect = () => {
    mongoose.connect(process.env.DATABASE_URL, {
        // useNewUrlParser:true,
        // useUnifiedTopology:true
    }).then(() => {
        console.log("Database Connection Established")
    }).catch((error) => {
        console.log("Error in Database Connection");
        console.log(error);
        process.exit(1);
    })
}