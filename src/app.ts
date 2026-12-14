import express from "express";

const app = express();
import apiRoutes from "./routes/index.ts";
//Global middleware
app.use(express.json()); //to send and receive response request in json automatically
app.use(express.urlencoded({ extended: true }));

// app.get("/health", (req, res) => {
//   res.status(200).json({
//     sucess: true,
//     message: "Backend is running sucessfully",
//   });
// });
//API routes
app.use("/api/v1", apiRoutes);

export default app;
