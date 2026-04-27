const mongoose = require("mongoose");
const url ="mongodb+srv://salahyasinibrahim:salah@cluster0.iaif6ug.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

const connectDB =()=>{
    console.log("DB connect")
    return mongoose.connect(url)
}
module.exports = connectDB