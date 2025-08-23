import express from 'express';
import dotenv from 'dotenv'
import { connectDB } from './db/connectDB.js';
import authRoutes from './routes/auth.route.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World 123");
});

app.use("/api/smartauth", authRoutes)

app.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
});