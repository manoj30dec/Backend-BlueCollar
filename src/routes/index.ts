import { Router } from "express";

import healthRoutes from "./health.routes.ts";

const router = Router();

//Health routes
router.use("/health", healthRoutes);

export default router;
