import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { Playlist } from "../models/playlist.models.js"
import mongoose from "mongoose"

const creatPlaylist = asyncHandler(async(req, res) => {
    const {name, description} = req.body
    const { videoId } = req.params
    const user = req.user._id 

    if(!name || !description){
        throw new ApiError(400, "Name and description is required")
    }

    if(!videoId || !user){
        throw new ApiError(400, "Video Id and owner required to add in playlist")
    }

    const playlist = await Playlist.create(
        {
            name,
            description,
            videos : videoId,
            owner: user
        }
    )

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlist,
            "Playlist created successfully"
        )
      )

})

const getUserslayList = asyncHandler(async(req, res) => {
    const {userId} = req.params

    if(!userId){
        throw new ApiError(400, "User Id is required")
    }

    const playlists = await Playlist.aggregate(
        [
            {
                $match:{
                    owner: new mongoose.Types.ObjectId(userId)
                }
            },
            {
                $lookup: {
                    from: "videos",
                    localField: "videos",
                    foreignField: "_id",
                    as: "playlistVideos"
                }
            },
            {
                $project: {
                    "name": 1,
                    "description": 1,
                    "playlistVideos.title": 1,
                    "playlistVideos.description": 1,
                    "playlistVideos.views": 1,

                }
            }
        ]
    )

    if (playlists.length === 0){
        throw new ApiError(404, "playlist not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlists,
            "User playlist fetched"
        )
      )

})

const getPlaylistById = asyncHandler(async(req, res) => {
    const {playlistId} = req.params

    if(!playlistId){
        throw new ApiError(400, "Playlist Id is required")
    }

    const playlist = await Playlist.findById(playlistId)

    if (!playlist){
        throw new ApiError(404, "Playlist not found")
    }

    return res 
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlist,
            "Playlist fetched successfully"
        )
      )
})

const addVideoToPlayList = asyncHandler(async(req, res) => {
    const {videoId, playlistId} = req.params
    const user = req.user?._id

    if (!videoId || !user || !playlist){
        throw new ApiError(401, "Unauthorized")
    }

    const playlist = await Playlist.findOneAndUpdate(
        {
            _id: playlistId,
            owner: user
        },
        {
            
            $addToSet: {
                videos: videoId
            }
        },
        {new: true}
    )

    if (!playlist){
        throw new ApiError(404, "Playlist not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlist,
            "Video added successfully"
        )
      )
})

const removeVideoFromPlayList = asyncHandler(async(req, res) => {
    const {videoId, playlistId} = req.params
    const user = req.user?._id

    if (!videoId || !playlistId || !user ){
        throw new ApiError(400, "Video Id and user Id is required")
    }

    const playlist = await Playlist.findOneAndUpdate(
        {
            _id : playlistId,
            owner: user
        },
        {
            $pull: {
                videos: videoId
            }
        },{
            new: true
        }
    )

    if (!playlist){
        throw new ApiError(404, "Playlist not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlist,
            "Playlist video removed successfully"
        )
      )
})

const deletePlaylist = asyncHandler(async(req, res) => {
    const { playlistId } = req.params
    const user = req.user?._id

    if (!user || !playlistId){
        throw new ApiError
    }

    const playlist = await Playlist.findOneAndDelete(
        {
            _id: playlistId,
            owner: user
        }
    )

    if (!playlist){
        throw new ApiError(404, "Playlist not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlist,
            "Playlist deleted successfully"
        )
      )
})

const updatePlaylist = asyncHandler(async(req, res) => {
    const { playlistId } = req.params
    const { name, description } = req.body
    const user = req.user?._id

    if (!playlistId || !name){
        throw new ApiError(400, "Playlist Id, title and description is required")
    }

    if(!user){
        throw new ApiError(404, "User not found")
    }

    const playlist = await Playlist.findOneAndUpdate(
        {
            _id: playlistId,
            owner: req.user
        },
        {
            name,
            description
        },
        {new: true}
    )

    if (!playlist){
        throw new ApiError(404, "Playlist not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            playlist,
            "User playlist updated successfully"
        )
      )
})

export {
    creatPlaylist,
    updatePlaylist,
    deletePlaylist,
    getPlaylistById,
    removeVideoFromPlayList,
    addVideoToPlayList,
    getUserslayList
}