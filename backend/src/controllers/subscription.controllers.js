import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { Subscription } from "../models/subscription.models.js"
import mongoose from "mongoose"

const toggleSubscription = asyncHandler(async(req, res) => {
    const { channelId } = req.params
    const user = req.user?._id

    if (!channelId || !user){
        throw new ApiError(400, "User Id and channel Id is required")
    }

    console.log("LoggedIn user", req.user?._id)
    console.log("Channel id", req.params.channelId)
    
    const isSubscribed = await Subscription.findOne({
        subscriber: user,
        channel: channelId
    })

    if(isSubscribed){
        await Subscription.findByIdAndDelete(isSubscribed._id)

        return res 
          .status(200)
          .json(
            new ApiResponse(
                200,
                {},
                "Channel unsubscribed successfully"
            )
          )
    }
    else{
        const newSubscriber = await Subscription.create({
            subscriber: user,
            channel: channelId
        })

        return res
          .status(200)
          .json(
            new ApiResponse(
                200,
                newSubscriber,
                "User successfully subscribed the channel"
            )
          )
    }
})

const getUserChannelSubscribers  = asyncHandler(async(req, res) => {
    const { channelId } = req.params

    if(!channelId){
        throw new ApiError(400, "Channel Id is required")
    }

    const subscribers = await Subscription.aggregate(
        [
            {
                $match: {
                    channel: new mongoose.Types.ObjectId(channelId)
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "subscriber",
                    foreignField: "_id",
                    as: "subscribers"
                }
            },
            {
                $unwind: "$subscribers"
            },
            {
                $project: {
                    "subscribers.email": 1,
                    "ubscribers.username": 1,
                    "subscribers.avatar": 1
                }
            }
        ]
    )

    const subscribersCount = await Subscription.countDocuments({
        channel: channelId
    })

    if (!subscribers.length){
        return res
          .status(200)
          .json(
            new ApiResponse(
                200,
                {
                    subscribers: [],
                    subscribersCount: 0
                },
                "No subscribers found"
            )
          )
    }

    return res 
      .status(200)
      .json(
        new ApiResponse(
            200,
            {
              subscribers,
              subscribersCount
            },
            "Channel subscribers fetched successfully"
        )
      ) 
})

const getSubscribedChannels = asyncHandler(async(req, res) => {
    const { subscriberId } = req.params
    
    if(!subscriberId){
        throw new ApiError(400, "Subscriber Id is required")
    }

    const channelsSubscribed = await Subscription.aggregate(
        [
            {
                $match: {
                    subscriber: new mongoose.Types.ObjectId(subscriberId)
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "channel",
                    foreignField: "_id",
                    as: "subscribedTo"   
                }
            },
            {
                $unwind: "$subscribedTo"
            },
            {
                $project: {
                    "subscribedTo.fullname": 1,
                    "subscribedTo.username": 1,
                    "subscribedTo.email": 1,
                    "subscribedTo.avatar": 1
                }
            }
        ]
    )

    if (channelsSubscribed.length === 0){
        throw new ApiError(404,"Not subscribed to any channel")
    }

    const members = await Subscription.countDocuments({
        subscriber: subscriberId
    })

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            {
                channelsSubscribed,
                members
            },
            "The subscribed channels are fetched"
        )
      )
})

const checkSubscription = asyncHandler(async(req, res) => {
    const {channelId} = req.params
    const user = req.user?._id

    if (!user || !channelId) {
        throw new ApiError(400, "Channel id is required and user should be logged in")
    }

    const subscription = await Subscription.findOne(
        {
            subscriber: user,
            channel: channelId
        }
        
    )

    return res
      .status(200)
      .json(
        new ApiResponse(
            200,
            {isSubscribed: Boolean(subscription)},
            "Subscription status fetched successfully "
        )
      )
})

export{
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels,
    checkSubscription
}