import 'dotenv/config.js';
import express from 'express'
import connectDB from './configs/db.js';
const app = express();


connectDB();

app.listen(3000 , ()=>{
    console.log(`Server is running on PORT ${3000}`);
})