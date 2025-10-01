const express = require('express');
const foodPartnerController = require("../controller/food-partner.controller");
const authMiddleWare = require("../middleware/auth.middleware") 





const router = express.Router();



/* GET /api/food/foodpartner/:id */
router.get('/food-partner/:id',authMiddleWare.authUserMiddleware,
   foodPartnerController.getFoodPartnerById,)
    
    module.exports = router;

