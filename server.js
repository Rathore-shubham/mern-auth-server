import express from "express"
import cors from "cors"
import connectDB from "./config/db.js";
import itemRoutes from "./routes/itemRoutes.js"
import dotenv from "dotenv"

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

connectDB(process.env.MONGO_URI);

app.get("/", (req,res) => {
  res.json("server running ------------------->")
})


app.use("/api/item", itemRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
