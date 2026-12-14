import express from "express";

const app = express();

app.use(express.json()); //to send and receive response request in json automatically

app.get("/health", (req, res) => {
  res.status(200).json({
    sucess: true,
    message: "Backend is running sucessfully",
  });
});

export default app;
