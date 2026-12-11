import { Router } from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { checkSubscription, getSubscribedChannels, getUserChannelSubscribers, toggleSubscription } from "../controllers/subscription.controllers.js";

const router = Router()

router.route("/toggle-subs/:channelId").post(verifyJwt, toggleSubscription)
router.route("/subscribers/:channelId").get(getUserChannelSubscribers)
router.route("/subscribed-channel/:subscriberId").get(getSubscribedChannels)
router.route("/check/:channelId").get(verifyJwt, checkSubscription)
export default router