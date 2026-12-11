import heroBg from "../assets/vidtube-hero.png"
import { Indent, Play, Upload } from "lucide-react";
import VideoCard from "../components/video/VideoCard";
import { NavLink } from "react-router-dom";
import VideoCardSkeleton from "../components/common/VideoSkeleton";
import { useState, useEffect } from "react";
import { getAllVideos } from "../services/videoService";

function Home() {
  const [allVideos, setAllVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async() => {
      try {
        const response = await getAllVideos()
        
        setAllVideos(response.data)

      } catch (error) {
        console.log("Failed to fetch videos", error);
      } finally{
        setLoading(false)
      }
    }
    fetchVideos()
  }, [])
  return (
    <div className="min-h-screen bg-[#090909] text-white p-6">

      {/* Hero Section */}
      
{/* Hero Section */}
    <section
      className="relative h-90 w-full rounded-2xl overflow-hidden mb-10 bg-cover bg-center"
       style={{
       backgroundImage: `
        linear-gradient(
        to right,
        rgba(0,0,0,0.85),
        rgba(0,0,0,0.15)
      ),
      url(${heroBg})
    `,
  }}
>
  <div className="relative z-10 h-full flex flex-col justify-center px-12 max-w-2xl">

    <h1 className="text-5xl font-bold tracking-tight text-white mb-4">
      Watch. Create. Share.
    </h1>

    <p className="text-[#CCCCCC] text-base leading-7 mb-7">
      Discover amazing videos, explore new creators
      and share your own stories with the world.
    </p>

    <div className="flex items-center gap-4">

      <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#DDDDDD] transition">
        Explore Videos
      </button>

      <NavLink to={'/upload'} className="flex items-center gap-2 border border-[#777777] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#252525] transition">
        Upload Video
      </NavLink>

    </div>
  </div>
</section>


      {/* Trending Section */}
    <section className="mt-10">

      {/* Section Heading */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">
          Trending Now
        </h2>
      </div>

        {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
        {/* VideoCard components will come here */}
        
        {!loading && allVideos.map((video) => (
          <VideoCard key={video._id} video= {video} />
        ))}

        {/*Video skeleton while fetching video from baackend */}
        {loading && Array.from({length:6}).map((_, index) => (
          <VideoCardSkeleton key={index}/>
        ))}

      </div>

    </section>

    </div>
  );
}

export default Home;
