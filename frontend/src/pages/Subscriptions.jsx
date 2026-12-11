import { Bell, MoreVertical } from "lucide-react";
import EmptyState from "../components/common/EmptyState";

function Subscriptions() {
  return (
    <div className="min-h-screen bg-[#090909] p-6">

      {/* Page Header */}
      <section>
        <h1 className="text-2xl font-bold text-white">
          Subscriptions
        </h1>

        <p className="text-sm text-[#999999] mt-2">
          Channels you follow
        </p>
      </section>

      <EmptyState title="Subscribed channels not found" description="You have not subscribed to any channel yet" />

      {/* Subscribed Channels }
      <section className="mt-8">

        {/* Channel List }
        <div className="flex flex-col">

          {/* Channel Item }
          <div className="flex items-center justify-between py-5 border-b border-[#252525]">

            {/* Channel Information }
            <div className="flex items-center gap-4">

              {/* Channel Avatar }
              <div className="w-16 h-16 rounded-full bg-[#303030] shrink-0">
              </div>

              {/* Channel Details }
              <div>
                <h2 className="text-white font-semibold text-base">
                  {/* Channel name }
                </h2>

                <p className="text-[#999999] text-sm mt-1">
                  {/* Subscribers count }
                </p>

                <p className="text-[#777777] text-xs mt-1">
                  {/* Channel description }
                </p>
              </div>

            </div>

            {/* Channel Actions }
            <div className="flex items-center gap-3">

              {/* Notification Button }
              <button className="p-2 rounded-full text-[#999999] hover:text-white hover:bg-[#252525] transition-colors">
                <Bell size={19} />
              </button>

              {/* Subscribed Button }
              <button className="bg-[#252525] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#353535] transition-colors">
                Subscribed
              </button>

              {/* More Options }
              <button className="p-2 rounded-full text-[#999999] hover:text-white hover:bg-[#252525] transition-colors">
                <MoreVertical size={19} />
              </button>

            </div>

          </div>

          {/* More subscribed channels will come here }

        </div>

      </section> */}

    </div>
  );
}

export default Subscriptions;
