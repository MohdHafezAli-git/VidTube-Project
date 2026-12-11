import { Video, ListVideo, Info } from "lucide-react";

function MyChannel() {
  return (
    <div className="min-h-screen bg-[#090909] p-6">

      {/* Channel Header */}
      <section>

        {/* Channel Banner */}
        <div className="w-full h-48 bg-[#202020] rounded-2xl overflow-hidden">
          {/* Channel banner image */}
        </div>

        {/* Channel Profile */}
        <div className="flex items-center gap-5 mt-6">

          {/* Creator Avatar */}
          <div className="w-24 h-24 rounded-full bg-[#303030] shrink-0">
          </div>

          {/* Channel Information */}
          <div className="flex-1">

            <h1 className="text-2xl font-bold text-white">
              {/* Channel name */}
            </h1>

            <p className="text-sm text-[#999999] mt-2">
              {/* Username · Subscribers · Videos */}
            </p>

            <p className="text-sm text-[#cccccc] mt-2">
              {/* Channel description */}
            </p>

          </div>

          {/* Subscribe Button */}
          <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#d9d9d9] transition-colors">
            Subscribe
          </button>

        </div>

      </section>

      {/* Channel Navigation */}
      <section className="mt-8 border-b border-[#303030]">

        <div className="flex items-center gap-8">

          <button className="flex items-center gap-2 text-white border-b-2 border-white pb-3">
            <Video size={18} />
            Videos
          </button>

          <button className="flex items-center gap-2 text-[#999999] hover:text-white pb-3 transition-colors">
            <ListVideo size={18} />
            Playlists
          </button>

          <button className="flex items-center gap-2 text-[#999999] hover:text-white pb-3 transition-colors">
            <Info size={18} />
            About
          </button>

        </div>

      </section>

      {/* Channel Videos */}
      <section className="mt-8">

        <h2 className="text-xl font-semibold text-white mb-6">
          Videos
        </h2>

        {/* Videos grid*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* VideoCard components will come here */}
        </div>

      </section>

    </div>
  );
}

export default MyChannel;
