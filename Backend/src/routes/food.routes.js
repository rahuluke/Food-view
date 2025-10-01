const express = require('express');
const foodController = require("../controller/food.controller")
const authMiddleWare = require("../middleware/auth.middleware")
const router = express.Router();
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),
})

/* POST /api/food/ [protected]*/
router.post('/',authMiddleWare.authfoodPartnerModel, upload.single("video"), foodController.createFood)


/* GET / api/food/ [protected] */
router.get('/',authMiddleWare.authUserMiddleware,
    foodController.getFoodItems,)

router.post('/like',authMiddleWare.authUserMiddleware,foodController.likeFood)

router.post('/save',
    authMiddleWare.authUserMiddleware,
    foodController.saveFood,
)

router.get('/saved',
    authMiddleWare.authUserMiddleware,
    foodController.getSavedFoodItems,

)
module.exports = router  