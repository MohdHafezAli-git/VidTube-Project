import { Play, Search, Bell, UserRound, Menu } from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Header({onMenuClick}) {

  const {user, isAuthenticated} = useAuth()
  return (
    <header className="h-17 w-full bg-[#090909] border-b border-[#292929] px-5 md:px-8 flex items-center justify-between">

      {/* Logo Section */}
      {/* Logo Section */}
    <div className="flex items-center gap-4 shrink-0">

    {/* Hamburger Button */}
    <button
      onClick={onMenuClick}
      className="w-10 h-10 flex items-center justify-center
      rounded-full text-[#AAAAAA]
      hover:text-white hover:bg-[#252525]
      transition-all duration-200 cursor-pointer"
    >
    <Menu size={23} strokeWidth={1.8} />
    </button>

  {/* VidTube Logo */}
    <div className="flex items-center gap-2.5">
       <div className="w-9 h-9 bg-[#303030] rounded-lg
       flex items-center justify-center">
      <Play
        size={21}
        fill="white"
        className="text-white ml-0.5"
      />
       </div>

        <h1 className="text-xl font-bold tracking-tight text-white">
          VidTube
        </h1>
      </div>

    </div> 

      {/* Search Section */}
      <div className="hidden sm:flex flex-1 max-w-137.5 mx-6">

        <div className="w-full h-10 bg-[#191919] border border-[#333333] rounded-full flex items-center px-4 hover:border-[#555555] transition-colors">

          <input
            type="text"
            placeholder="Search videos, channels..."
            className="w-full bg-transparent outline-none text-sm text-white placeholder:text-[#888888]"
          />

          <Search
            size={19}
            className="text-[#AAAAAA] shrink-0"
          />

        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5 shrink-0">

        <button className="text-[#AAAAAA] hover:text-white transition-colors">
          <Bell size={21} strokeWidth={1.8} />
        </button>

        
{/* User Profile */}
        <Link
          to={isAuthenticated ? "/profile" : "/login"}
          className="w-9 h-9 rounded-full bg-[#252525] border border-[#454545] flex items-center justify-center text-[#D4D4D4] hover:bg-[#353535] hover:text-white hover:border-[#666666] transition-all duration-200 cursor-pointer"
           >
           {user?.avatar ? (<img src={user?.avatar} alt="Avatar image" className="w-full h-full rounded-full object-cover"/>) : (<UserRound size={19} strokeWidth={1.8} />) }
       </Link>


      </div>

    </header>
  );
}

export default Header;
