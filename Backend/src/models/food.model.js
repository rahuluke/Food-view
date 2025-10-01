const mongoose = require('mongoose');
const foodPartnerModel = require('./foodpartnermodel');

const foodSchema = new mongoose.Schema({
    name: {
        type:String,
        required:true
    },
    video: {
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    foodPartner: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "foodpartner"
    },
    likecount:{
        type:Number,
        default:0,
    },
    
    savecount:{
            type:Number,
            default:0,
    }
    
})

const foodModel = mongoose.model("food",foodSchema);

module.exports = foodModel;