import { ListVideo, Plus, Play, MoreVertical } from "lucide-react";
import EmptyState from "../components/common/EmptyState";

function Playlists() {
  return (
    <div className="min-h-screen bg-[#090909] p-6">

      {/* Page Header */}
      <section className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Your Playlists
          </h1>

          <p className="text-sm text-[#999999] mt-2">
            Organize and enjoy your favorite videos
          </p>
        </div>

        {/* Create Playlist Button */}
        <button className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#d9d9d9] transition-colors">
          <Plus size={18} />
          Create Playlist
        </button>
      </section>

      {/* Playlist Filter */}
      <section className="flex items-center gap-3 border-b border-[#303030] mb-8">
        <button className="text-white border-b-2 border-white pb-3 px-2 text-sm font-medium">
          All Playlists
        </button>

        <button className="text-[#999999] hover:text-white pb-3 px-2 text-sm transition-colors">
          Created by you
        </button>

        <button className="text-[#999999] hover:text-white pb-3 px-2 text-sm transition-colors">
          Saved
        </button>
      </section>

      {/* Playlists Section */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <ListVideo size={22} className="text-white" />

          <h2 className="text-xl font-semibold text-white">
            Playlists
          </h2>
        </div>

        <EmptyState title="No playlist yet" description="Create a playlist to organize your favourite video"/>

        {/* Playlist Grid }
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {/* Playlist Card }
          <div className="group cursor-pointer">

            {/* Playlist Thumbnail }
            <div className="relative aspect-video bg-[#202020] rounded-xl overflow-hidden">

              {/* Actual playlist thumbnail will come from backend }

              <div className="absolute inset-0 flex items-center justify-center">
                <ListVideo size={40} className="text-[#777777]" />
              </div>

              {/* Playlist Videos Count }
              <div className="absolute bottom-0 right-0 bg-black/80 px-4 py-2 flex items-center gap-2">
                <ListVideo size={16} className="text-white" />

                <span className="text-xs text-white">
                  Videos
                </span>
              </div>

              {/* Play Overlay *}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play size={35} className="text-white fill-white" />
              </div>
            </div>

            {/* Playlist Information *}
            <div className="flex items-start justify-between mt-3">

              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-sm">
                  Playlist Title
                </h3>

                <p className="text-[#999999] text-xs mt-2">
                  Playlist description
                </p>
              </div>

              <button className="text-[#999999] hover:text-white transition-colors">
                <MoreVertical size={20} />
              </button>

            </div>

          </div>

        </div> */}
      </section>

    </div>
  );
}

export default Playlists