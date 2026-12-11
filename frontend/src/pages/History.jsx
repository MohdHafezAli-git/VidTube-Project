
import { Clock, MoreVertical } from "lucide-react";
import EmptyState from "../components/common/EmptyState";

function History() {
  return (
    <div className="min-h-screen bg-[#090909] p-6">

      {/* Page Header */}
      <section>
        <h1 className="text-2xl font-bold text-white">
          Watch History
        </h1>

        <p className="text-sm text-[#999999] mt-2">
          Videos you've watched
        </p>
      </section>

      {/* History Content */}
      <section className="mt-8">

        {/* History List */}
        <div className="flex flex-col gap-5">
          
           {/*When there is no videos in history */}
           <EmptyState title="No watch history yet" description="Videos you watch will appear here."/>

          {/* History Item
          <div className="flex items-start gap-4 group">

            {/* Video Thumbnail }
            <div className="relative w-64 aspect-video rounded-xl overflow-hidden bg-[#202020] shrink-0">

              {/* Actual thumbnail will come from backend }

              {/* Video Duration }
              <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {/* Duration }
              </span>

            </div>

            {/* Video Information }
            <div className="flex-1 min-w-0">

              {/* Video Title }
              <h2 className="text-white text-base font-semibold leading-6 line-clamp-2">
                {/* Video title }
              </h2>

              {/* Channel Name }
              <p className="text-[#999999] text-sm mt-2">
                {/* Channel name }
              </p>

              {/* Video Metadata }
              <p className="text-[#777777] text-xs mt-2">
                {/* Views · Upload date }
              </p>

              {/* Video Description }
              <p className="text-[#999999] text-sm mt-3 line-clamp-2">
                {/* Video description }
              </p>

            </div>

            {/* More Options }
            <button className="p-2 rounded-full text-[#777777] hover:text-white hover:bg-[#252525] transition-colors">
              <MoreVertical size={19} />
            </button>

          </div> */}

          {/* More history items will come here */ }

        </div> 

      </section>

    </div>
  );
}

export default History;
