import { Router } from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { getLikedVideos, toggleCommentLike, toggleVideoLike } from "../controllers/like.controllers.js";

const router = Router()

router.route("/toggle-vid/:videoId").post(verifyJwt, toggleVideoLike)
router.route("/toggle-comment/:commentId").post(verifyJwt, toggleCommentLike)
router.route("/getLikedVideos").get(verifyJwt, getLikedVideos)

export default router