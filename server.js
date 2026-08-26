import 'dotenv/config.js';
import express from 'express'
import connectDB from './configs/db.js';
import authRoutes from './routes/auth.route.js';
const app = express();


connectDB();
app.use(express.json());
app.use("/api/auth",authRoutes);

app.listen(3000 , ()=>{
    console.log(`Server is running on http://localhost:3000`);
})