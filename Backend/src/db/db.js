const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect("mongodb://localhost:27017/food-veiw")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err)=>{
        console.log("MongoDB CONNECTION ERROR:",err);
    })
}

module.exports = connectDB;