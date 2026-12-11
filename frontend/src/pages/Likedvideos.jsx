import { Heart, MoreVertical, Play } from "lucide-react";
import EmptyState from "../components/common/EmptyState";

function LikedVideos() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-6">

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Heart size={28} className="text-white" />

          <h1 className="text-3xl font-bold">
            Liked Videos
          </h1>
        </div>

        <p className="text-sm text-gray-400">
          Videos you have liked
        </p>
      </div>

      <EmptyState title="No liked videos yet" description="Videos you like will appear here"/>

      {/* Liked Videos List }
      <div className="flex flex-col gap-5">

        {/* Video Item }
        <div className="group flex flex-col sm:flex-row gap-4 rounded-xl p-3 transition hover:bg-[#1c1c1c]">

          {/* Thumbnail }
          <div className="relative w-full sm:w-64 aspect-video shrink-0 overflow-hidden rounded-lg bg-[#222]">

            <div className="absolute inset-0 flex items-center justify-center">
              <Play size={36} className="text-gray-500" />
            </div>

            {/* Video Duration }
            <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs">
              12:45
            </span>

            {/* Hover Play }
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
              <Play size={40} className="fill-white text-white" />
            </div>

          </div>

          {/* Video Details }
          <div className="flex flex-1 justify-between gap-4">

            <div className="flex flex-col gap-2">

              <h2 className="text-lg font-semibold leading-snug transition group-hover:text-gray-300">
                Video Title
              </h2>

              <p className="text-sm text-gray-400">
                Channel Name
              </p>

              <p className="text-sm text-gray-500">
                Views • Uploaded date
              </p>

              <p className="mt-1 line-clamp-2 text-sm text-gray-400">
                Video description will appear here once the video data
                is connected with the backend.
              </p>

            </div>

            {/* More Options }
            <button className="h-fit rounded-full p-2 transition hover:bg-[#333]">
              <MoreVertical size={20} />
            </button>

          </div>

        </div>

      </div> */}

    </div>
  );
}

export default LikedVideos;
