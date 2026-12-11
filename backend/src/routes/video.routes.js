import { Router } from "express"
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { deleteVideo, getAllVideos, getVideoById, publishAVideo, updateVideo } from "../controllers/video.controllers.js";

const router = Router()

router
  .route("/publish-video").post(
    verifyJwt,
    upload.fields(
        [
            {
                name: "videofile",
                maxCount: 1
            }, {
                name: "thumbnail",
                maxCount: 1
            }
        ]
    ),publishAVideo)
router.route("/v/:videoId").get(getVideoById)
router.route("/update/v/:videoId").patch(verifyJwt, upload.single("thumbnail"),updateVideo)
router.route("/delete/v/:videoId").delete(verifyJwt, deleteVideo)
router.route("/all-videos").get(getAllVideos)

export default router