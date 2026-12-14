import { Router } from "express";
const router = Router();

//get /health
router.get("/", (req, res) => {
  res.status(200).json({
    sucess: true,
    message: "Backend is running sucessfully",
  });
});

export default router;
