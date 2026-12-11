import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { Comment } from "../models/comment.models.js"

const addComment = asyncHandler(async(req, res) => {
    const { comment } = req.body
    const user = req.user?._id
    const { videoId } = req.params

    if (!comment || !videoId){
        throw new ApiError(401, "Comment and video is required")
    }

    if(!user){
        throw new ApiError(401, "Unauthorized")
    }

    const myComment = await Comment.create(
        {
            content: comment,
            owner: user,
            video: videoId
        }
    )

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            myComment,
            "Comment is created"
        )
      )
})

const updateComment = asyncHandler(async(req, res) => {
    const { commentId } = req.params
    const { comment } = req.body
    const user = req.user?._id

    if (!commentId){
        throw new ApiError(400,"Comment is is required")
    }

    if (!user){
        throw new ApiError(404, "Unauthorized")
    }

    const newComment = await Comment.findByIdAndUpdate(
        {
            _id: commentId,
            owner: user
        },
        {
            content: comment
        },
        {new : true}
    )

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            newComment,
            "Comment has been updated"
        )
      )
})

const deleteComment = asyncHandler(async(req, res) => {
  const {commentId} = req.params
  
  if(!commentId){
    throw new ApiError(400, "Comment Id is required")
  }

  const comment = await Comment.findByIdAndDelete(
    {
        _id: commentId,
        owner: req.user?._id
    }
  )

  return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            {},
            "Comment deleted successfully"
        )
    )
})

export{
    addComment,
    updateComment,
    deleteComment
}