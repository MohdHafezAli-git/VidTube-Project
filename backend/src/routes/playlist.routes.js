import { Router } from "express";
import { addVideoToPlayList, creatPlaylist, deletePlaylist, getPlaylistById, getUserslayList, removeVideoFromPlayList, updatePlaylist } from "../controllers/playlist.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js"

const router = Router()

router.route("/create-playlist/:videoId").post(verifyJwt, creatPlaylist)
router.route("/user-playlist/:userId").get(getUserslayList)
router.route("/playlist-by-id/:playlistId").get(getPlaylistById)
router.route("add-vid-playlist/:videoId/:playlistId").patch(verifyJwt, addVideoToPlayList)
router.route("remove-vid-playlist/:videoId/:playlistId").patch(verifyJwt, removeVideoFromPlayList)
router.route("/delete-playlist/:playlistId").delete(verifyJwt, deletePlaylist)
router.route("/update-playlist/:playlistId").patch(verifyJwt, updatePlaylist)


export default router