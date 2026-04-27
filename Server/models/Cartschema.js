const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    uid:{
        type: mongoose.Types.ObjectId,
        require: true,
        ref: 'User'
    },
    Iid:{
        type: mongoose.Types.ObjectId,
        require: true,
        ref: 'ProductsSchema'
    },
    quantity:{
        type:Number,
        require:true
    }
})
module.exports = mongoose.model('Cart',cartSchema);