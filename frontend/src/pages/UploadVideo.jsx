
import { Upload, ImagePlus, Video, X } from "lucide-react";

function UploadVideo() {
  return (
    <div className="min-h-screen bg-[#090909] p-6">

      {/* Page Header */}
      <section className="mb-8">
        <h1 className="text-2xl font-bold text-white">
          Upload Video
        </h1>

        <p className="text-sm text-[#999999] mt-2">
          Share your video with the VidTube community
        </p>
      </section>

      {/* Upload Form */}
      <section className="max-w-4xl">

        <div className="bg-[#151515] border border-[#303030] rounded-2xl p-6">

          {/* Video Upload Area */}
          <div className="border-2 border-dashed border-[#404040] rounded-xl p-10 flex flex-col items-center justify-center text-center hover:border-[#777777] transition-colors">

            <div className="w-16 h-16 rounded-full bg-[#252525] flex items-center justify-center mb-4">
              <Upload size={28} className="text-white" />
            </div>

            <h2 className="text-white font-semibold text-lg">
              Upload your video
            </h2>

            <p className="text-[#999999] text-sm mt-2">
              Select a video file from your device
            </p>

            <button className="mt-5 bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#d9d9d9] transition-colors">
              Select Video
            </button>

            <p className="text-[#666666] text-xs mt-4">
              Supported video formats will be shown here
            </p>

          </div>

          {/* Video Details */}
          <div className="mt-8 space-y-6">

            {/* Video Title */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Video Title
              </label>

              <input
                type="text"
                placeholder="Add a title for your video"
                className="w-full bg-[#202020] border border-[#404040] rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-white transition-colors"
              />
            </div>

            {/* Video Description */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Description
              </label>

              <textarea
                rows="5"
                placeholder="Tell viewers about your video"
                className="w-full bg-[#202020] border border-[#404040] rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-white transition-colors resize-none"
              />
            </div>

            {/* Thumbnail Upload */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Thumbnail
              </label>

              <div className="border border-[#404040] rounded-lg p-5 flex items-center gap-4 hover:bg-[#202020] transition-colors">

                <div className="w-12 h-12 rounded-lg bg-[#252525] flex items-center justify-center">
                  <ImagePlus size={22} className="text-[#999999]" />
                </div>

                <div className="flex-1">
                  <p className="text-white text-sm font-medium">
                    Upload a thumbnail
                  </p>

                  <p className="text-[#777777] text-xs mt-1">
                    Choose an image for your video
                  </p>
                </div>

                <button className="text-white text-sm border border-[#404040] px-4 py-2 rounded-lg hover:bg-[#303030] transition-colors">
                  Select Image
                </button>

              </div>
            </div>

            {/* Visibility */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Visibility
              </label>

              <select className="w-full bg-[#202020] border border-[#404040] rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-white">
                <option>Public</option>
                <option>Private</option>
              </select>
            </div>

            {/* Upload Button */}
            <div className="flex justify-end pt-4 border-t border-[#303030]">

              <button className="bg-white text-black px-7 py-3 rounded-full text-sm font-semibold hover:bg-[#d9d9d9] transition-colors">
                Publish Video
              </button>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default UploadVideo;
