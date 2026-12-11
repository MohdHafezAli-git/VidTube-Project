import { Router } from "express";
import { registerUser,
    logoutUser,
    refreshAccessToken,
    loginUser,
    getCurrentUser,
    changeCurrentPassword,
    changeAccountDetails,
    getWatchHistory,
    getChannelProfile,
    updateUserCoverImage,
    updateUserAvatar } from "../controllers/user.controllers.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router()

// Unsecured routes
router
  .route("/register").post( 
    upload.fields([
        {
            name : "avatar",
            maxCount : 1 
        } , {
            name : "coverImage",
            maxCount : 1
        }
    ]),
    registerUser)
router.route("/login").post(loginUser)
router.route("/refresh-token").post(refreshAccessToken)

// Secured routes

router
  .route("/logout").post(verifyJwt, logoutUser)
router.route("/current-user").get(verifyJwt, getCurrentUser)
router.route("/change-password").post(verifyJwt, changeCurrentPassword)
router.route("/change-account-details").post(verifyJwt, changeAccountDetails)
router.route("/watch-history").get(verifyJwt, getWatchHistory)
router.route("/c/:username").get(verifyJwt, getChannelProfile)
router.route("/avatar").patch(verifyJwt, upload.single("avatar"), updateUserAvatar)
router.route("/cover-image").patch(verifyJwt, upload.single("coverImage"), updateUserCoverImage)

export default router