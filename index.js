import app from "./app.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT;
const DB_URL = process.env.DB_URL;

mongoose
  .connect(DB_URL)
  .then(() => {
    console.log("Connected success");
    app.listen(PORT, () => {
      console.log(`Server is running on port 3000`);
    });
  })
  .catch((err) => {
    console.log("Connection failed:", err);
  });
