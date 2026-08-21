import express from "express";
import userRoutes from "./routes/userRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());
app.use("/users", userRoutes);
app.use(errorMiddleware);
export default app;
