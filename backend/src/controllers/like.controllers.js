import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { Like } from "../models/like.models.js"

const toggleVideoLike = asyncHandler(async(req, res) => {
    const user = req.user?._id
    const { videoId } = req.params

    if (!user || !videoId){
        throw new ApiError(401, "You need to login and select the video to like or dislike the video")
    }

    const isLikedBy = await Like.findOne(
        {
            video: videoId,
            likedBy: user
        }
    )

    if(isLikedBy){
        await Like.deleteOne(
            {
                _id: isLikedBy._id
            }
        )

        return res
          .status(200)
          .json(
            new ApiResponse(
                200, 
                {},
                "Video is unliked by user"
            )
          )
    }
    else{
        const like = await Like.create(
        {
            video: videoId,
            likedBy: req.user?._id
        }
     )

     return res
       .status(200)
       .json(
        new ApiResponse(
            200,
            like,
            "Video liked by user sucessfully"
        )
       )
    }

})

const toggleCommentLike = asyncHandler(async(req, res) => {
    const user = req.user?._id
    const { commentId } = req.params

    if (!user || !commentId){
        throw new ApiError(401, "You need to be login to like the comment")
    }

    const existedLike = await Like.findOne({
        comment: commentId,
        likedBy: user
    })

    if(existedLike){
        await Like.deleteOne({
            _id: existedLike._id
        })

        return res
          .status(200)
          .json(
            new ApiResponse(
                200,
                {},
                "Comment disliked successfully"
            )
          )
    }
    else{
        const like = await Like.create({
            comment: commentId,
            likedBy: user
        })

        return res
          .status(200)
          .json(
            new ApiResponse(
                200,
                like,
                "Comment liked successfully"
            )
          )
    }
})

const getLikedVideos = asyncHandler(async(req, res) => {
    const user = req.user?._id
    if (!user){
        throw new ApiError(401, "Unauthorized user")
    }
    const likedVideos = await Like.aggregate(
        [
            {
                $match: {
                    likedBy: req.user?._id
                }
            },
            {
                $lookup:{
                    from: "videos",
                    localField: "video",
                    foreignField: "_id",
                    as: "likedVideos",
                    pipeline:[
                        {
                            $lookup:{
                                from: "users",
                                localField: "owner",
                                foreignField: "_id",
                                as: "owner"
                            }
                        },
                        {
                            $unwind: "$owner"
                        }
                    ]
                }
            },{
                $unwind: "$likedVideos"
            },
            {
                $project:{
                    "likedVideos.title": 1,
                    "likedVideos.description": 1,
                    "likedVideos.thumbnail": 1,
                    "likedVideos.views":1,
                    "likedVideos.owner.username": 1,
                    "likedVideos.owner.avatar": 1
                }
            }
            
        ]
    )

    if(likedVideos.length === 0){
        throw new ApiError(404, "Liked videos not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            likedVideos,
            "All liked videos has been fetched"
        )
      )
}) 

export {
    toggleCommentLike,
    toggleVideoLike,
    getLikedVideos
}