const mongoose = require("mongoose");
const url ="YOUR MONGOES URL"

const connectDB =()=>{
    console.log("DB connect")
    return mongoose.connect(url)
}
module.exports = connectDB
