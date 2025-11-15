const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const connDB=()=>{
    mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/atelier' )
    .then(()=>console.log("Database connected successfully"))
    .catch((err)=>console.log("Database connection failed: ", err));
}

module.exports=connDB;  