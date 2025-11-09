import express from "express";
import mongoose from "mongoose";
import Product from "./models/product.model.js";
import productRoute from "./routes/product.route.js";

//.env configuration
import dotenv from "dotenv";
dotenv.config();

const app = express();

// Middleware to parse JSON bodies and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Server started log
app.listen(3000, () => {
  console.log("server is listening on port 3000");
});

// Routes
app.use("/api/products", productRoute);

// Root endpoint
app.get("/", (req, res) => {
  res.send(" Edit me to send info to front");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to MongoDB");
  })
  .catch(() => {
    console.log("failed to connect . MongoDB");
  });
