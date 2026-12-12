import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { User } from "../models/user.models.js"
import { uploadOnCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"

const generateAccessAndRefreshToken = async(userId) => {
    
    try {
        const user = await User.findById(userId)
    
        if (!user){
            throw new ApiError(404 , "User not found")
        }
    
        const accessToken = user.generateAccessToken()
        
        const refreshToken = user.generateRefreshToken()
    
        user.refreshToken = refreshToken
        user.save({validateBeforeSave : false})
        return {accessToken , refreshToken}
    } catch (error) {
        throw new ApiError(500 , "Something went wrong while creating the access and refresh token" )
    }
}


const registerUser = asyncHandler(async(req , res) => {
    const {fullname , email , username , password} = req.body
    
    if ([fullname , email , username , password].some((field) => field?.trim() === "" )){
        throw new ApiError(400 , "All fields are required")
    }

    const existedUser = await User.findOne({
        $or : [
            {email: email},
            {username: username}
        ]
    })

    if (existedUser){
        if (existedUser.username === username){
            throw new ApiError(409, "Username is already exists")
        }

        if(existedUser.email === email){
            throw new ApiError(409, "Email already exists")
        }
    }

    const avatarLocalPath = req.files?.avatar?.[0]?.path
    const coverLocalPath = req.files?.coverImage?.[0]?.path

    console.log("path of cover imsge" , coverLocalPath);
    
    // Before improvement
    // const avatar = await uploadOnCloudinary(avatarLocalPath)
    // console.log("Avatar cloudinary response" , avatar);

    // let coverImage = ""
    // if (coverLocalPath){
    //     coverImage = await uploadOnCloudinary(coverLocalPath)
    // }

    let avatar
    try {
        avatar = await uploadOnCloudinary(avatarLocalPath)
        console.log("avatar uploaded",avatar);
    } catch (error) {
        console.log("Error uploading avatar" , error);
        throw new ApiError(500 , "Failed to upload avatar")
        
    }

    let coverImage
    try {
        coverImage = await uploadOnCloudinary(coverLocalPath)
        console.log("Cover image uploaded",coverImage);
        
    } catch (error) {
        console.log("Error uploading cover image" , error);
        throw new ApiError(500 , "Failed to upload cover image")
        
    }

    try {
        const user = await User.create(
            {
                fullname,
                avatar : avatar?.url || "",
                coverImage : coverImage?.url || "",
                email,
                username,
                password
            }
        )
        console.log("User created:", user);
        console.log("User ID:", user?._id);
    
        const createdUser = await User.findById(user._id).select(
            "-password -refreshToken"
        ) 
    
        if (!createdUser){
            throw new ApiError(500 , "Something went wrong while creating a user")
        }

        const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user?._id)

        const options = {
            httpOnly: true,
            secure: true
        }
    
        return res
          .status(201)
          .cookie("accessToken", accessToken, options)
          .cookie("refreshToken", refreshToken, options)
          .json(
            new ApiResponse(
                200,
                createdUser,
                "User has been created successfully"
            )
          )
    } catch (error) {
        console.log("user creation failed",error);

        if (avatar){
            await deleteFromCloudinary(avatar.public_id)
        }

        if (coverImage){
            await deleteFromCloudinary(coverImage.public_id)
        }

        if(error.code === 11000) {
           const field = Object.keys(error.keyValue)[0];
           throw new ApiError(409, `${field} already exists`);
        }

        console.log("User creation failed", error);

         throw new ApiError(500 , "Something went wrong while creating a user and images are deleted")
        
    }
})

const loginUser = asyncHandler(async(req , res) => {
    const {username, password} = req.body
    
    if (!username){
        throw new ApiError(401 , "Username is required")
    }

    if (!password){
        throw new ApiError(401, "Password is required")
    }

    const user = await User.findOne({
        $or : [
            {username: username},
            { email: username}
        ]
    })

    if (!user){
        throw new ApiError(404 , "User not found")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)
    
    if (!isPasswordValid){
        throw new ApiError(401 , "Password is incorrect")
    }

    const {accessToken , refreshToken} = await generateAccessAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")
    
    if (!loggedInUser){
        throw new ApiError(404 , "User not found")
    }

    const options = {
        httpOnly : true,
        secure : true
    }

    return res
      .status(200)
      .cookie("accessToken" , accessToken , options)
      .cookie("refreshToken" , refreshToken , options)
      .json(
        new ApiResponse(
            200,
            loggedInUser,
            "User logged in successfully"
        )
      )
})

const logoutUser = asyncHandler(async(req, res) => {
    const user = User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken : undefined
            }
        },
        {new : true}
    )

    if(!user){
        throw new ApiError(404, "User not found")
    }

    const options = {
        httpOnly : true,
        secure : process.env.NODE_ENV === "production"
    }
    return res
      .status(200)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json(
        new ApiResponse(
            200,
            {},
            "User logged out successfully"
        )
      )
})

const getCurrentUser = asyncHandler(async(req, res) => {
    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            req.user,
            "Current user fetched"
        )
      )
})

const changeCurrentPassword = asyncHandler(async(req, res) => {
    const {oldPassword, newPassword} = req.body

    if (!oldPassword && !newPassword){
        throw new ApiError(404, "Old and new password is required ")
    }

    const user = await User.findById(req.user?._id)

    const ispasswordvalid = await user.isPasswordCorrect(oldPassword)

    if(!ispasswordvalid){
        throw new ApiError(404, "Old password is not correct")
    }

    user.password = newPassword
    
    await user.save({validateBeforeSave: false})

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            {},
            "Password has been changed successfully"
        )
      )
})

const changeAccountDetails = asyncHandler(async(req, res) => {
    const {fullname, email} = req.body

    if(!fullname && !email){
        throw new ApiError(400, "Fullname and email is required")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set:{
                fullname,
                email:email
            }
        },
        {
            new:true
        }
    ).select("-password")
    if(!user){
        throw new ApiError(401, "User not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            {},
            "Account details updated"
        )
      )
})

const updateUserAvatar = asyncHandler(async(req, res) => {
    const avatarLocalPath = req.file?.path

    if (!avatarLocalPath){
        throw new ApiError(400, "Avatar file is required")
    }

    const avatar = await uploadOnCloudinary(avatarLocalPath)

    if(!avatar?.url){
        throw new ApiError(500, "Something went wrong while uploading avatar")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set:{
                avatar: avatar.url
            }
        },
        {new: true}
    ).select("-password -refreshToken")

    if (!user){
        throw new ApiError(404, "User not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            user,
            "Avatar has been updated successfully"
        )
      )
})

const updateUserCoverImage = asyncHandler(async(req, res) => {
    const coverLocalpath = req.file?.path

    if (!coverLocalpath){
        throw new ApiError(400, "Cover image is required")
    }

    const coverImage = await uploadOnCloudinary(coverLocalpath)

    if(!coverImage?.url){
        throw new ApiError(500, "Something went wrong while uploading cover image")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                coverImage: coverImage.url
            }
        },
        {new : true}
    ).select("-refreshToken -password")

    if (!user){
        throw new ApiError(404, "User not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            user,
            "Cover Image has been updated successfully"
        )
      )
})

const getChannelProfile = asyncHandler(async(req, res) => {
    const {username} = req.params

    if (!username){
        throw new ApiError(400, "username is required")
    }

    const channel = await User.aggregate(
        [
            {
                $match:{
                    username: username?.toLowerCase()
                }
            },

            {
                $lookup:{
                    from: "subscriptions",
                    localField: "_id",
                    foreignField: "channel",
                    as: "subscribers"
                }
            },
            {
                $lookup:{
                    from: "subscriptions",
                    localField: "_id",
                    foreignField :"subscriber",
                    as: "subscribedTo"
                }
            },
            {
                $addFields:{
                    subscriberCount:{
                        $size: {
                            $ifNull: ["$subscribers", []]
                        }
                    },
                    channelsSubscribedToCount:{
                        $size: {
                            $ifNull: ["$subscribedTo", []]
                        }
                    },
                    isSubscribed:{
                        $cond: {
                            if: {$in: [req.user?._id, "$subscribers.subscriber"]},
                            then: true,
                            else: false
                        }
                    }
                }
            },
            {
                $project:{
                    username: 1,
                    fullname: 1,
                    avatar: 1,
                    subscriberCount: 1,
                    channelsSubscribedToCount: 1,
                    isSubscribed: 1,
                    coverImage: 1
                }
            }
        ]
    )

    if (!channel?.length){
        throw new ApiError(404, "Channel not found")
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            channel[0],
            "Channel fetched successfully"
        )
      )

})

const getWatchHistory = asyncHandler(async(req, res) => {
    const user = await User.aggregate(
        [
            {
                $match: {
                    _id: new mongoose.Types.ObjectId(req.user?._id)
                }
            },
            {
                $lookup: {
                    from: "video",
                    localField: "watchHistory",
                    foreignField: "_id",
                    as: "watchHistory",
                    pipeline: [
                        {
                            $lookup:{
                                from: "users",
                                localField: "owner",
                                foreignField: "_id",
                                as: "owner",
                                pipeline: [
                                    {
                                        $project: {
                                            fullname: 1,
                                            username: 1,
                                            avatar: 1
                                        }
                                    }
                                ]
                            }
                        },
                        {
                            $addFields: {
                                owner: {
                                    $first: {
                                        $ifNull: ["$owner", []]
                                    }
                                }
                            }
                        }
                    ]
                }
            }
        ]
    )

    if (!user){
        throw new ApiError(400, "Something went wrong")
    }

    return res 
      .status(200)
      .json(
        new ApiResponse(
            200,
            user[0]?.watchHistory,
            "Watch history fetched successfully"
        )
      )
})

const refreshAccessToken = asyncHandler(async(req , res)=> {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if (!incomingRefreshToken){
        throw new ApiError(401 , "Refresh token is required")
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET          
        )
        const user = await User.findById(decodedToken?._id)

        if (!user){
            throw new ApiError(401 , "Refresh token is invalid")
        }

        if (incomingRefreshToken !== user?.refreshToken){
            throw new ApiError(401 , "Invalid refresh token")
        }

        const options = {
            httpOnly : true,
            secure : true
        }

        const {accessToken , refreshToken : newRefreshToken} = await generateAccessAndRefreshToken(user._id)

        res
          .status(200)
          .cookie("accessToken" , accessToken , options)
          .cookie("refreshToken" , newRefreshToken , options)
          .json(
            new ApiResponse(
                200,
                {
                    accessToken,
                    refreshToken : newRefreshToken
                },
                "Access token refreshed successfully"
            )
          )
    } catch (error) {
        throw new ApiError(500 , "Something went wrong while refreshing access token ")
    }
})


export {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    changeCurrentPassword,
    changeAccountDetails,
    updateUserAvatar,
    updateUserCoverImage,
    getChannelProfile,
    getWatchHistory,
    refreshAccessToken
}