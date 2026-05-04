let mongoose = require("mongoose")

let connectDb = async () => {
    try {
        await mongoose.connect('mongodb://localhost:0.0.0.0/kodex')
        console.log("MongoDB connected");
    } catch (error) {
        console.log('Error in connecting MongoDB', error);
    }
}

module.exports = connectDb