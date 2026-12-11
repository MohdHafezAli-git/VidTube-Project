import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { Video } from "../models/video.models.js"
import { uploadOnCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js"

const publishAVideo = asyncHandler(async(req, res) => {
    const {title, description} = req.body

    if(!title){
        throw new ApiError(400, "Title is required")
    }

    const owner = req.user?._id

    if (!owner){
        throw new ApiError(400, "login is required")
    }


    const videoFileLocalPath = req.files?.videofile?.[0]?.path
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path

    if (!videoFileLocalPath){
        throw new ApiError(401, "Video file is required")
    }

    let videofile

    try {
        videofile = await uploadOnCloudinary(videoFileLocalPath)
        console.log("Video file uploaded");
    } catch (error) {
        throw new ApiError(400, "something went wrong while uploading video file");
    }

    let thumbnail

    try {
        thumbnail = await uploadOnCloudinary(thumbnailLocalPath)
        console.log("thumbnail uploaded");
    } catch (error) {
        throw new ApiError(400, "Eror uploading thumbnail");
    }

    try {
        const video = await Video.create(
            {
                title,
                description,
                videofile: videofile.secure_url,
                thumbnail:thumbnail.secure_url,
                owner,
                duration: videofile.duration,
            }
        )
    
        return res
          .status(200)
          .json(
            new ApiResponse(
                200,
                video,
                "Video has been published successfully"
            )
          )
    } catch (error) {
        console.log("Video publication has been failed");
        
        if (videofile){
            await deleteFromCloudinary(videofile.public_id)
        }

        if (thumbnail){
            await deleteFromCloudinary(thumbnail.public_id)
        }

        throw new ApiError(401, "Something went wrong while publishing video on cloudinary also vid and thumbnail is deleted")
    }
})

const getVideoById = asyncHandler(async(req, res) => {
    const {videoId} = req.params

    if (!videoId){
        throw new ApiError(401, "Video Id is required")
    }

    const video = await Video.findById(videoId).populate("owner", "username avatar")
    
    if (!video){
        throw new ApiError(404, "Video not found")
    }

    if(video){
        video.views++

        await video.save()
    }

    return res 
      .status(200)
      .json(
        new ApiResponse(
            200,
            video,
            "Video fetched successfully"
        )
      )
})

const updateVideo = asyncHandler(async(req, res) => {
    const user = req.user?._id
    const {videoId} = req.params
    const {title, description,} = req.body

    if(!videoId || !user){
        throw new ApiError(401, "Video Id or user not found")
    }

    const thumbnailLocalPath = req.file?.path

    let thumbNail

    if (thumbnailLocalPath) {
        try {
            thumbNail = await uploadOnCloudinary(thumbnailLocalPath)
        } catch (error) {
            throw new ApiError(400, "failed to upload thumbnail")
        }
    }

    const updateData = {
        title,
        description
    }

    if(thumbNail){
        updateData.thumbnail = thumbNail.url
    }

    try {
        const video = await Video.findOneAndUpdate(
            {
                _id: videoId,
                owner: user
            },
            {
                $set: updateData
            },
            {new : true}
        )
            
        return res
          .status(200)
          .json(
            new ApiResponse(
                200,
                video,
                "Video has been updated successfully"
            )
          )
    } catch (error) {
        console.log("Failed to update video");

        if(thumbNail){
            await deleteFromCloudinary(thumbNail.public_id)
        }

        throw new ApiError(401, "Something went wrong while updating video and thumbnail is deleted")
        
    }
})

const deleteVideo = asyncHandler(async(req, res) => {
    const { videoId } = req.params
    const user = req.user?._id

    if(!videoId || !user){
        throw new ApiError(404, "Video or user not found")
    }

    const video = await Video.findOneAndDelete(
        {
            _id: videoId,
            owner: user
        }
    )

    if (!video){
        throw new ApiError(404, "Video not found")
    }

    // Have to work more

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            {},
            "Video has been deleted"
        )
      )
})

const getAllVideos = asyncHandler(async(req, res) => {
    const videos = await Video.find({isPublished: true}).select('-isPublished').populate("owner", "username avatar")

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            videos,
            "All videos are fetched"
        )
      )
})

export {
    publishAVideo,
    updateVideo,
    deleteVideo,
    getVideoById,
    getAllVideos
}

