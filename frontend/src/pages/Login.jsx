import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Video } from "lucide-react";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [fieldErrors, setFieldErrors] = useState({
    username: "",
    password: ""
  })
  const [isSubmiting, setIsSubmiting] = useState(false)

  const navigate = useNavigate()
  const {login} = useAuth()

  const handleFormSubmit = async(e) => {
    e.preventDefault()

    setFieldErrors({
      username: "",
      password: ""
    })
    
    if (!username.trim()){
      setFieldErrors(prev => ({...prev, username: "Username is required"}))
      return
    }

    if (!password){
      setFieldErrors(prev => ({...prev, password: "Password is required"}))
      return
    }

    const userData = {
      username,
      password
    }

    setIsSubmiting(true)

    try {
      const response = await loginUser(userData)
      login(response);
      
      navigate("/")
    } catch (error) {
      const message = error.response?.data?.message || "Login failed"

      if(message.toLowerCase().includes("user not found")){
        setFieldErrors(prev => ({...prev, username: "Account does not exist. Please register first"}))
      }

      else if(message.toLowerCase().includes("password is incorrect")){
        setFieldErrors(prev => ({...prev, password: "password is incorrect"}))
      }
      else{
        console.log("Error user login", error)
      }
    }
    finally{
      setIsSubmiting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* VidTube Logo */}
        <Link to="/" className="flex justify-center items-center gap-3 mb-8">
          <Video size={30} className="text-white" />

          <h1 className="text-3xl font-bold text-white">
            VidTube
          </h1>
        </Link>

        {/* Login Card */}
        <div className="bg-[#181818] border border-[#303030] rounded-xl p-8">

          <h2 className="text-2xl font-semibold text-white text-center">
            Welcome Back
          </h2>

          <p className="text-[#AAAAAA] text-center mt-2 mb-8">
            Sign in to continue watching
          </p>

          <form className="space-y-5" onSubmit={handleFormSubmit}>

            {/* Email */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA]"
              />

              {fieldErrors.username && (
                <p className="text-red-400 text-sm mt-2">
                  {fieldErrors.username}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 pr-12 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA]"
                />
          
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AAAAAA] hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
                {fieldErrors.password && (
                  <p className="text-red-400 text-sm mt-2">
                    {fieldErrors.password}
                  </p> 
                )}
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-[#AAAAAA] hover:text-white"
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isSubmiting}
              className="w-full bg-white hover:bg-[#DDDDDD] text-black font-semibold py-3 rounded-lg transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmiting ? (<span className="h-5 w-5 rounded-full border-2 border-black/30 border-t-black animate-spin" />) : ("Sign In")}
            </button>

          </form>

          {/* Registration Option */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#303030]" />
            <span className="text-[#777777] text-sm">OR</span>
            <div className="flex-1 h-px bg-[#303030]" />
          </div>

          <p className="text-[#AAAAAA] text-sm text-center">
            New to VidTube?{" "}
            <Link
              to="/register"
              className="text-white font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>

        </div>

        <p className="text-[#666666] text-xs text-center mt-6">
          © 2026 VidTube
        </p>

      </div>
    </div>
  );
};

export default Login;