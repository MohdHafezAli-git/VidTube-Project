import {
  Home,
  Users,
  UserRound,
  History,
  Clock,
  ThumbsUp,
  ListVideo,
} from "lucide-react";

import { NavLink } from "react-router-dom";


function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`
        shrink-0 overflow-hidden bg-[#090909]
        border-r border-[#292929] py-5
        ${isOpen ? "w-64" : "w-20"}
      `}
    >
      {/* Main Navigation */}
      <nav className="space-y-2 px-2">

        {/* Discover */}
        <NavLink
          to={"/"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-white text-sm font-medium
            transition-all duration-200
            hover:bg-[#252525]
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <Home size={19} className="shrink-0" />
          {isOpen && <span>Discover</span>}
        </NavLink>

        {/* Subscriptions */}
        <NavLink
          to={"/subscriptions"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-[#AAAAAA] text-sm
            transition-all duration-200
            hover:bg-[#252525] hover:text-white
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <Users size={19} className="shrink-0" />
          {isOpen && <span>Subscriptions</span>}
        </NavLink>

        {/* My Channel */}
        <NavLink
          to={"/my-channel"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-[#AAAAAA] text-sm
            transition-all duration-200
            hover:bg-[#252525] hover:text-white
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <UserRound size={19} className="shrink-0" />
          {isOpen && <span>My Channel</span>}
        </NavLink>

      </nav>

      {/* Divider */}
      <div className="border-t border-[#292929] my-5 mx-3" />

      {/* Library Navigation */}
      <nav className="space-y-2 px-2">

        {/* History */}
        <NavLink
          to={"/history"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-[#AAAAAA] text-sm
            transition-all duration-200
            hover:bg-[#252525] hover:text-white
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <History size={19} className="shrink-0" />
          {isOpen && <span>History</span>}
        </NavLink>

        {/* Watch Later */}
        <NavLink
          to={"/watch-later"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-[#AAAAAA] text-sm
            transition-all duration-200
            hover:bg-[#252525] hover:text-white
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <Clock size={19} className="shrink-0" />
          {isOpen && <span>Watch Later</span>}
        </NavLink>

        {/* Liked Videos */}
        <NavLink
          to={"/liked-videos"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-[#AAAAAA] text-sm
            transition-all duration-200
            hover:bg-[#252525] hover:text-white
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <ThumbsUp size={19} className="shrink-0" />
          {isOpen && <span>Liked Videos</span>}
        </NavLink>

        {/* Playlists */}
        <NavLink
          to={"/playlists"}
          onClick={onClose}
          className={({isActive}) =>`
            flex items-center w-full py-3 rounded-xl
            text-[#AAAAAA] text-sm
            transition-all duration-200
            hover:bg-[#252525] hover:text-white
            ${isOpen ? "justify-start gap-4 px-4" : "justify-center px-0"}
            ${isActive ? "bg-[#303030] text-white" : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"}`}
        >
          <ListVideo size={19} className="shrink-0" />
          {isOpen && <span>Playlists</span>}
        </NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;
