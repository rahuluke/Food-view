const foodModel = require('../models/food.model');
const storageService = require('../service/storage.service');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const {v4:uuid} = require("uuid")

async function createFood(req, res){

    const fileUploadResult = await storageService.uploadFile(req.file.buffer,uuid());

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id

    })

    res.status(201).json({
        message:"food created Successfully",
        food: foodItem
    })
}

async function getFoodItems(req,res){
    const foodItem = await foodModel.find({})
    res.status(200).json({
        message:"Food item Fetched Successfully",
        foodItem
    })
}

async function likeFood(req,res){
    const {foodId} = req.body;
    const user = req.user

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId,
    })

    if(isAlreadyLiked){
        await likeModel.deleteOne({
            user: user._id,
            food: foodId,
        })

        await foodModel.findByIdAndUpdate(foodId,{
            $inc: { likecount: -1 }
        })

        return res.status(200).json({
            message:"Food Unliked Successfully"
        })
    }

     const like = await likeModel.create({
        user: user._id,
        food: foodId,
    }) 

    await foodModel.findByIdAndUpdate(foodId,{
        $inc: { likecount: 1 }
    })

    res.status(201).json({
        message:"Food Liked Successfully",
        like
    })
}    

async function saveFood(req,res){

    const {foodId} = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId,
    })

    if (isAlreadySaved){
        await saveModel.deleteOne({
            user: user._id,
            food: foodId,
        })

        await foodModel.findByIdAndUpdate(foodId,{
            $inc: { savecount: -1 }
        })

    return res.status(200).json({
        message:"Food Unsaved Successfully"
    })

}

 const save = await saveModel.create({
    user: user._id,
    food: foodId,
 })

 await foodModel.findByIdAndUpdate(foodId,{
    $inc: { savecount: 1 }
 })

 res.status(201).json({
    message:"Food Saved Successfully",
    save
 })
}

async function getSavedFoodItems(req,res){

    const user = req.user;

    const savedFoods  = await saveModel.find({user: user._id}).populate('food'); 

    if (!savedFoods || savedFoods.length === 0) {
        return res.status(404).json({
            message: "No saved food items found for this user."
        });
    }

    res.status(200).json({
        message: "Saved food retrieved successfully.",
        savedFoods
    });

}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSavedFoodItems
} 