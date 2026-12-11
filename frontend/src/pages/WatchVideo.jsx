import { useParams } from "react-router-dom";
import { checkSubscriptions, getVideoById, subscribersCount, toggleSubscription } from "../services/videoService";
import { useState } from "react";
import { useEffect } from "react";

function WatchVideo() {

  const {videoId} = useParams()
  console.log(videoId);

  const handleSubscribtions = async(channelId) => {
   try {
      await toggleSubscription(channelId)
      setSubscribe((prev) => !prev)

      const response = await subscribersCount(channelId)
      setSubscribercount(response.subscribersCount)
      console.log("Vdeo owner Id", video?.owner._id);
      
    } catch (error) {
      console.log("Error fetching subscribers", error)
    }
  }

  const [video, setVideo] = useState(null)
  const [Subscribe, setSubscribe] = useState(false)
  const [subscriberCount, setSubscribercount] = useState(null)

  useEffect(() => {
    const fetchVideo = async() => {
      try {
        const response = await getVideoById(videoId)
        if (response && response.videofile) {
          response.videofile = response.videofile.replace(/^http:\/\//i, 'https://')
        }
        setVideo(response)
      } catch (error) {
        console.log("Error fetching video", error);
      }
    }
    fetchVideo()
  },[videoId])

  useEffect(() => {
    const fetchSubscription = async() =>{
      try {
        const response = await checkSubscriptions(video?.owner?._id)
        setSubscribe(response.isSubscribed)
      } catch (error) {
        console.log("Error fetching subscriptions", error);
      }
    }
    fetchSubscription()
  }, [video?.owner?._id])

  useEffect(() => {
    if (!video?.owner?._id) return

    const fetchSubscriberCount = async() => {
      try {
        const response = await subscribersCount(video?.owner?._id)
        setSubscribercount(response.subscribersCount)
      } catch (error) {
        console.log("Error fetching subscribers count", error);
      }
    } 
    fetchSubscriberCount()
  }, [video?.owner?._id])

  console.log("video url:", video?.videofile);

  const compatibleVideoUrl = video?.videofile?.replace(
  "/upload/",
  "/upload/vc_h264,ac_aac/"
);
  
  return (
    <div className="min-h-screen bg-[#090909] p-6">

      {/* Video Player */}
      <section className="w-full max-w-5xl">

        <div className="w-full max-w-4xl bg-black rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
          {/* Actual video player will come later */}
          {
            video && video.videofile && (
              <video 
                key={video?._id}
                src={compatibleVideoUrl}
                autoPlay
                controls 
                playsInline
                className="w-full h-full object-contain"
              />
            )
          }
        </div>


      {/* Video Details */}
       <div className="mt-5">

         {/* Video Title */}
         <h1 className="text-2xl font-bold text-white">
           {/* Video title will come from backend */}
           {video?.title}
        </h1>

       {/* Creator Section */}
  <div className="flex items-center justify-between mt-4">

         {/* Creator Information */}
    <div className="flex items-center gap-3">

      {/* Creator Avatar */}
      <div className="w-11 h-11 rounded-full bg-[#303030] shrink-0">
        <img src={video?.owner?.avatar} alt="Creator"  className="w-12 h-12 rounded-full object-cover" />
      </div>

      {/* Creator Name */}
      <div>
        <h3 className="text-white font-semibold">
          {/* Creator name */}
          {video?.owner?.username}
        </h3>

        <p className="text-[#777777] text-xs mt-1">
          {/* Subscribers count */}
          {subscriberCount} {subscriberCount === 1 ? "Subscriber" : "Subscribers"}
        </p>
      </div>

    </div>

    {/* Subscribe Button */}
    <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#d9d9d9] transition-colors" onClick={() => handleSubscribtions(video?.owner?._id)}>
      {Subscribe ? "Subscribed" : "Subscribe"}
    </button>

  </div>

{/* Video Actions */}
<div className="flex items-center gap-3 mt-5">

  {/* Like Button */}
  <button className="flex items-center gap-2 bg-[#252525] text-white px-4 py-2 rounded-full hover:bg-[#353535] transition-colors">
    <span>👍</span>
    <span>Like</span>
  </button>

  {/* Share Button */}
  <button className="flex items-center gap-2 bg-[#252525] text-white px-4 py-2 rounded-full hover:bg-[#353535] transition-colors">
    <span>↗</span>
    <span>Share</span>
  </button>

</div>

{/* Video Description */}
<div className="mt-5 bg-[#202020] rounded-xl p-4">

  {/* Video Stats */}
  <div className="flex items-center gap-3 text-white text-sm font-medium mb-3">
    {/* Views and upload date */}
    {video?.views} {video?.views === 1 ? "view" : "views"}
  </div>

  {/* Description */}
  <p className="text-[#cccccc] text-sm leading-6">
    {/* Video description will come from backend */}
    {video?.description}
  </p>

</div>

{/* Comments Section */}
<div className="mt-8">

  {/* Comments Heading */}
  <h2 className="text-xl font-semibold text-white mb-5">
    Comments
  </h2>

  {/* Add Comment */}
  <div className="flex items-center gap-3 mb-6">

    {/* User Avatar */}
    <div className="w-10 h-10 rounded-full bg-[#303030] shrink-0">
    </div>

    {/* Comment Input */}
    <input
      type="text"
      placeholder="Add a comment..."
      className="w-full bg-transparent border-b border-[#404040] text-white text-sm py-2 outline-none focus:border-white transition-colors"
    />

  </div>

</div>


       
    </div>


{/* Related Videos */}
<section className="mt-10">

  {/* Heading */}
  <h2 className="text-xl font-semibold text-white mb-6">
    Related Videos
  </h2>

  {/* Related Video Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* VideoCard components will come here */}

  </div>

</section>



      </section>

    </div>
  );
}

export default WatchVideo;
