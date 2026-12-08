import { Router } from "express";
import {
  getChannelStats,
  getChannelVideos,
} from "../controllers/dashboard.controllers.js";
import { verifyJWt } from "../middlewares/auth.middlewares.js";

const router = Router();
router.use(verifyJWt);

router.route("/stats").get(getChannelStats);
router.route("/videos").get(getChannelVideos);

export default router;