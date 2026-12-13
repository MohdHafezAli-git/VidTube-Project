import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  ImagePlus,
  UserRound,
  Mail,
  LockKeyhole,
  LogOut,
  ChevronRight,
  Clapperboard,
  Pencil
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { logoutUser, updateAvatar, updateCoverImage } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const {user, logout, updateUser} = useAuth()
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [logoutLoading, setLogoutLoading] = useState(false)
  const [coverImage, setCoverImage] = useState(null)
  const [avatar, setAvatar] = useState(null)
  const [isSavingCover, setIsSavingCover] = useState(false)
  const [isSavingAvatar, setIsSavingAvatar] = useState(false)
  const [coverImgPreview, setCoverImgPreview] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [coverError, setCoverError] = useState("") 
  const [avatarError, setAvatarError] = useState("")
  const navigate = useNavigate()
  const coverInputRef = useRef(null)
  const avatarInputRef = useRef(null)

  const handleLogout = async() => {
    setLogoutLoading(true)
    try {
      await logoutUser()
      logout()
      setShowLogoutModal(false)
      navigate("/login", {replace: true})
    } catch (error) {
      console.log("Error logging out the user", error)
    }
    finally {
      setLogoutLoading(false)
    }
  }

  const handleFileSubmit = (e) => {
    const file = e.target.files[0]
  
    if (!file) return

    setCoverImage(file)

    const preview = URL.createObjectURL(file)
    setCoverImgPreview(preview);
  }

  const handleAvatarFileSubmit = (e) => {
    const file = e.target.files[0]

    if (!file) return

    setAvatar(file)

    const preview = URL.createObjectURL(file)
    setAvatarPreview(preview)

  }

  const handleCancelEditCover = () => {
    setCoverImage(null)
    setCoverImgPreview(null)
    setCoverError("")
    coverInputRef.current.value = ""
  }

  const handleCancelEditAvatar = () => {
    setAvatar(null)
    setAvatarPreview(null)
    setAvatarError("")
    avatarInputRef.current.value= ""
  }

  const handleSaveCoverImg = async() => {

    setCoverError("")

    if (!coverImage) return
    setIsSavingCover(true)

    const formData = new FormData()
    formData.append("coverImage", coverImage)

   try {
    const updatedUser = await updateCoverImage(formData)
    updateUser(updatedUser)
    handleCancelEditCover()
   } catch (error) {
    setCoverError( "Something went wrong while upliading the cover image")
    console.log("Error updating cover image", error);
   }
   finally{
    setIsSavingCover(false)
   }
  }

  const handleSaveAvatar = async() => {

    setAvatarError("")

    if (!avatar) return
    setIsSavingAvatar(true)

    const formData = new FormData()
    formData.append("avatar", avatar)

    try {
      const updatedUser = await updateAvatar(formData)
      updateUser(updatedUser)
    } catch (error) {
      setAvatarError("Something went wrong while upliading the avatar")
      console.log("Error uploading avatar", error);
    }
    finally{
      setIsSavingAvatar(false)
    }
  }

  useEffect(() => {
    return () => {
      if (coverImgPreview){
        URL.revokeObjectURL(coverImgPreview)
      }
    }
  }, [coverImgPreview])

  useEffect(() => {
    return () => {
      if (avatarPreview){
        URL.revokeObjectURL(avatarPreview)
      }
    }
  }, [avatarPreview])

  return (
    <div className="min-h-screen bg-black text-white px-4 md:px-8 py-8">

      <div className="max-w-5xl mx-auto">

        {/* Page heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-semibold">
            My Profile
          </h1>
          <p className="text-neutral-500 text-sm mt-2">
            Manage your personal information and account
          </p>
        </div>

        {/* Profile card */}
        <div className="bg-[#111111] border border-neutral-800 rounded-2xl overflow-hidden">

          {/* Cover image */}
          <div className="relative h-40 md:h-56 bg-linear-to-br from-neutral-700 to-neutral-900">
            {(coverImgPreview || user?.coverImage) && (
              <img src={coverImgPreview || user?.coverImage} alt="Cover Image" className="absolute inset-0 w-full h-full object-cover"/>
            )}

            <input type="file" accept="image/*" onChange={handleFileSubmit} ref={coverInputRef} className="hidden" />

            <button onClick={() => coverInputRef.current.click()} className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/20 hover:bg-black/80 px-3 py-2 rounded-lg text-xs font-medium text-white transition cursor-pointer">
             {coverImgPreview ? (<Pencil size={15} />) : ( <ImagePlus size={17} />)}
              {coverImgPreview ? "Edit Image" : "Add Cover Image"}
            </button>

          </div>
          

          {/* Profile information */}
          <div className="px-6 pb-6">

            {/* Avatar */}
            <div className="relative w-28 h-28 -mt-14">

              <div className="w-full h-full rounded-full bg-neutral-800 border-4 border-[#111111] flex items-center justify-center">
                {(avatarPreview || user?.avatar) ? (
                  <img src={avatarPreview || user?.avatar} alt="Avatar" className="absolute inset-0 w-full h-full object-cover rounded-full"/>
                ) :  <UserRound size={45} />}
              </div>

              <input type="file" accept="image/*" onChange={handleAvatarFileSubmit} ref={avatarInputRef} className="hidden" />

              <button onClick={() => avatarInputRef.current.click()} className="absolute bottom-1 right-1 bg-neutral-700 hover:bg-neutral-600 p-2 rounded-full border-2 border-[#111111]">
                <Camera size={16} />
              </button>

            </div>



            <div className="flex flex-wrap items-center justify-between gap-4 mt-4">

              <div>
                <h2 className="text-2xl font-semibold">
                  {user?.fullname}
                </h2>

                <p className="text-neutral-400 mt-1">
                  {user?.username}
                </p>

                <p className="text-neutral-500 text-sm mt-2">
                  VidTube member
                </p>
              </div>

              {coverImage && (
    <div className="flex items-center justify-between gap-3 px-6 py-4">

        <div>
            <p className="text-sm font-medium">
                Unsaved changes
            </p>
            <p className="text-xs text-neutral-500 mt-1">
                New cover image selected
            </p>
        </div>

        <div className="flex items-center gap-3">
            <button disabled= {isSavingCover} onClick={handleCancelEditCover} className="px-4 py-2 text-sm border border-neutral-700 rounded-lg hover:bg-neutral-800 transition cursor-pointer">
                Cancel
            </button>

            <button disabled={isSavingCover} onClick={handleSaveCoverImg} className="px-4 py-2 text-sm bg-white text-black font-medium rounded-lg hover:bg-neutral-200 transition cursor-pointer">
                {isSavingCover ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-400 border-t-black rounded-full animate-spin" />
                  </>
                ) : ("Save")}
            </button>
        </div>

    </div>
)}


              {avatar && (
    <div className="flex items-center justify-between gap-3 px-6 py-4">

        <div>
            <p className="text-sm font-medium">
                Unsaved changes
            </p>
            <p className="text-xs text-neutral-500 mt-1">
                New avatar selected
            </p>
        </div>

        <div className="flex items-center gap-3">
            <button disabled= {isSavingAvatar} onClick={handleCancelEditAvatar} className="px-4 py-2 text-sm border border-neutral-700 rounded-lg hover:bg-neutral-800 transition cursor-pointer">
                Cancel
            </button>

            <button disabled={isSavingAvatar} onClick={handleSaveAvatar} className="px-4 py-2 text-sm bg-white text-black font-medium rounded-lg hover:bg-neutral-200 transition cursor-pointer">
                {isSavingAvatar ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-400 border-t-black rounded-full animate-spin" />
                  </>
                ) : ("Save")}
            </button>
        </div>

    </div>
)}

 
            </div>
          </div>
        </div>

        {coverError && (
          <p className="text-red-400 text-sm mt-2">
            {coverError}
          </p>
        )}

        {avatarError && (
          <p className="text-red-400 text-sm mt-2">
            {avatarError}
          </p>
        )}


        {/* Account settings */}
        <div className="mt-8">

          <h2 className="text-lg font-semibold mb-4">
            Account settings
          </h2>

          <div className="bg-[#111111] border border-neutral-800 rounded-2xl divide-y divide-neutral-800 overflow-hidden">

            {/* Personal information */}
            <button className="w-full flex items-center gap-4 p-5 hover:bg-neutral-900 transition text-left">

              <UserRound size={21} />

              <div className="flex-1">
                <h3>Personal information</h3>
                <p className="text-sm text-neutral-500 mt-1">
                  Manage your name and username
                </p>
              </div>

              <ChevronRight size={18} />

            </button>

            {/* Email */}
            <button className="w-full flex items-center gap-4 p-5 hover:bg-neutral-900 transition text-left">

              <Mail size={21} />

              <div className="flex-1">
                <h3>Email address</h3>
                <p className="text-sm text-neutral-500 mt-1">
                  Manage your registered email
                </p>
              </div>

              <ChevronRight size={18} />

            </button>

            {/* Password */}
            <button className="w-full flex items-center gap-4 p-5 hover:bg-neutral-900 transition text-left">

              <LockKeyhole size={21} />

              <div className="flex-1">
                <h3>Change password</h3>
                <p className="text-sm text-neutral-500 mt-1">
                  Keep your account secure
                </p>
              </div>

              <ChevronRight size={18} />

            </button>

            {/* My channel */}
            <button className="w-full flex items-center gap-4 p-5 hover:bg-neutral-900 transition text-left">

              <Clapperboard size={21} />

              <div className="flex-1">
                <h3>My Channel</h3>
                <p className="text-sm text-neutral-500 mt-1">
                  Manage your videos and channel
                </p>
              </div>

              <ChevronRight size={18} />

            </button>

          </div>
        </div>

        {/* Logout */}
        <div className="mt-6">

          <button onClick={() => setShowLogoutModal(true)} className="w-full flex items-center gap-4 p-5 bg-[#111111] border border-neutral-800 rounded-xl hover:bg-neutral-900 transition">
            <LogOut size={21} />
            <span>Logout</span>

            <ChevronRight size={18} className="ml-auto" />
          </button>

            {showLogoutModal && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">

        <div className="w-full max-w-sm bg-[#161616] border border-neutral-800 rounded-2xl p-6 shadow-2xl">

            <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center mb-5">
                <LogOut size={24} />
            </div>

            <h2 className="text-xl font-semibold">
                Log out of VidTube?
            </h2>

            <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
                Are you sure you want to log out?
            </p>

            <div className="flex gap-3 mt-6">

                <button onClick={() => setShowLogoutModal(false)} className="flex-1 border border-neutral-700 hover:bg-neutral-800 rounded-lg py-2.5 transition">
                    Cancel
                </button>

                <button onClick={handleLogout} disabled={logoutLoading} className="flex-1 bg-white text-black font-medium       rounded-lg py-2.5 flex items-center justify-center gap-2 hover:bg-neutral-200 transition disabled:opacity-60 disabled:cursor-not-allowed">
                  {logoutLoading ? (
                    <> 
                      <div className="w-4 h-4 border-2 border-neutral-400 border-t-black rounded-full animate-spin" />
                    </>
                  ) : ("Log out")}
                    
                </button>

            </div>
        </div>
    </div>
)}
            
          

        </div>

      </div>
    </div>
  );
};

export default Profile;