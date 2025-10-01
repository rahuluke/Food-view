const foodPartnerModel = require('../models/foodpartnermodel');
const foodModel = require('../models/food.model');

async function getFoodPartnerById(req, res) {   

    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId)
    const foodItemsByPartner = await foodModel.find({ foodPartner: foodPartnerId });

    if (!foodPartner) {
        return res.status(404).json({ message: "Food Partner not found" });
    }

    res.status(200).json({
        message: "Food Partner Retrived Successfully ",
        foodPartner: {...foodPartner.toObject(),foodItems: foodItemsByPartner },
});
};

module.exports = { getFoodPartnerById };