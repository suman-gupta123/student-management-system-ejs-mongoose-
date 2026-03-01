import express from "express";
import route from "./routes/route.js";
import connectDB from "./db/db.js";
import dotenv from "dotenv";

// Load environment variables first
dotenv.config();

// 1️⃣ Initialize Express app BEFORE using app.set or app.use
const app = express();

// 2️⃣ Set views and template engine
app.set("views", "./views");
app.set("view engine", "ejs");

// 3️⃣ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4️⃣ Connect to MongoDB
const DATABASEURL = process.env.DATABASEURL || "mongodb://127.0.0.1:27017/sms";
connectDB(DATABASEURL);

// 5️⃣ Routes
app.use("/", route);

// 6️⃣ Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});