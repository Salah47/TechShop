const mongoose = require("mongoose")

const productschema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    productType:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    rating:{
        type:Number,
        required:true
    },
    timeLeft:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    totalSales:{
        type:Number,
        required:true
    }
})
module.exports = mongoose.model('ProductsSchema', productschema)