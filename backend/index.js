import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import { connectDB } from './db/CONNECTdb.js';
import authRoutes from "./routes/auth.route.js";
import tripRoutes from "./routes/trip.route.js";
import journalRoutes from "./routes/journal.route.js";
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({origin:"http://localhost:5173", credentials:true}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/journals", journalRoutes);

app.listen(PORT, () => {
    connectDB(); 
    console.log("Server is running on port: ", PORT);
});