const express          = require("express");
const bodyParser       = require("body-parser");
const session          = require('express-session');
const passport         = require('passport');
const router           = require('../routes/authRoute');
const mongoose         = require('mongoose');
const cors             = require('cors');
const dotenv           = require('dotenv');
dotenv.config();  

var app    = express();

//////////////////////////////////////
// connection to database:
const connDB = require('../config/dbconn');
const { mongo } = require("mongoose");
connDB();

mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB database');
  app.listen(5000, () => {
    console.log('Server is running on port 5000');
  });
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
}); 

//////////////////////////////////////

app.use(bodyParser.json()); 




app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST'],
  credentials: true
}));

app.use('/auth', router);





////////////////////////////////////////

///////////////////////////////////////


