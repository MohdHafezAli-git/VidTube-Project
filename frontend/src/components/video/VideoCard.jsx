import { MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";


function formatDuration(seconds) {
  const totalSeconds = Math.floor(seconds);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


function formatUploadTime(createdAt) {
  const now = new Date();
  const uploadDate = new Date(createdAt);

  const difference = Math.floor(
    (now - uploadDate) / 1000
  );

  const minutes = Math.floor(difference / 60);
  const hours = Math.floor(difference / 3600);
  const days = Math.floor(difference / 86400);

  if (minutes < 1) return "Just now";
  if (hours < 1) return `${minutes} minutes ago`;
  if (days < 1) return `${hours} hours ago`;

  return `${days} days ago`;
}

function VideoCard({video}) {
  const navigate = useNavigate()
  const handleVideoOnClick = () => {
    navigate(`/watch/${video._id}`)
  }

  return (
    <div className="w-full group cursor-pointer transition-all duration-300" onClick={handleVideoOnClick}>

      {/* Thumbnail */}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#252525]">

        {/* Thumbnail */}
        <div className="w-full h-full bg-[#202020] transition-transform duration-300 group-hover:scale-105">
          <img src={video.thumbnail} alt={video.title} className="w-full aspect-video object-contain rounded-lg transition-transform duration-300 group-hover:scale-105" />
        </div>

        {/* Video duration */}
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded" >
          {/* Duration */}
          {formatDuration(video.duration)}
       </span>

      </div>

      {/* Video Details */}
      <div className="flex items-start gap-3 mt-3">

        {/* Creator Avatar */}
        <div className="w-10 h-10 rounded-full bg-[#303030] shrink-0 overflow-hidden">
          {/* Actual avatar will come from backend */}
         <img src= {video.owner.avatar} alt= {video.owner.username} className="w-full h-full object-cover" />
        </div>

        {/* Title and Channel */}
        <div className="flex-1 min-w-0">

          <h3 className="text-white text-sm font-semibold leading-5 line-clamp-2">
            {/* Video title */}
            {video.title}
          </h3>

          <p className="text-[#999999] text-xs mt-1">
            {/* Channel name */}
            {video.owner.username}
          </p>

          <p className="text-[#777777] text-xs mt-1">
            {/* Views · Upload date */}
            {video.views} {video.views === 1 ? "view" : "views"}
            {" • "}
            {formatUploadTime(video.createdAt)}
          </p>

        </div>

        {/* More Options */}
        <button className="text-[#777777] hover:text-white p-1 rounded-full hover:bg-[#303030] transition-colors">
          <MoreVertical size={19} />
        </button>

      </div>
    </div>
  );
}

export default VideoCard;