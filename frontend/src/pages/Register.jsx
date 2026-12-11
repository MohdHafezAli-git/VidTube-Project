import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Video } from "lucide-react";
import { postUserDetails } from "../services/authService";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullname, setFullName] = useState("")
  const [username, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [fieldErrors, setFieldErrors] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    passwordLength : ""
  })
  const [isSubmiting, setIsSubmiting] = useState(false)

  const navigate = useNavigate()
  const { register } = useAuth()
  

  const handleFormSubmit = async(e) => {
    e.preventDefault()

    setFieldErrors("")

   if (!fullname.trim()) {
    setFieldErrors(prev => ({ ...prev, fullname: "Full name is required" }));
    return;
}

if (!username.trim()) {
    setFieldErrors(prev => ({ ...prev, username: "Username is required" }));
    return;
}

const usernameRegex = /^(?=.*[0-9])(?=.*[._])[a-zA-Z0-9._]+$/;

if (!usernameRegex.test(username)) {
    setFieldErrors(prev => ({
        ...prev,
        username: "Username must contain a number and . or _"
    }));
    return;
}

if (!email.trim()) {
    setFieldErrors(prev => ({ ...prev, email: "Email is required" }));
    return;
}

if (!password) {
    setFieldErrors(prev => ({ ...prev, password: "Password is required" }));
    return;
}

if (password.length < 6){
  setFieldErrors(prev => ({ ...prev, passwordLength: "password requires more than 6 characters" }))
  return
}
if (!confirmPassword) {
    setFieldErrors(prev => ({
        ...prev,
        confirmPassword: "Please confirm your password"
    }));
    return;
}

if (password !== confirmPassword) {
    setFieldErrors(prev => ({
        ...prev,
        confirmPassword: "Passwords do not match"
    }));
    return;
}

    const userData = {
        fullname,
        username,
        email,
        password
    }

    setIsSubmiting(true)
    try {
      const response = await postUserDetails(userData)
      console.log("registration successfull", response);
      
      register(response)

      navigate("/")

        
    } catch (error) {
      const message = error.response?.data?.message
      
      if (message?.toLowerCase().includes("username")){
        setFieldErrors(prev => ({ ...prev, username: message}))
      }
      else if (message?.toLowerCase().includes("email")){
        setFieldErrors(prev => ({ ...prev, email: message}))
      }
      else {
        console.log("Error registering user", error);
        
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

        {/* Register Card */}
        <div className="bg-[#181818] border border-[#303030] rounded-xl p-8">

          <h2 className="text-2xl font-semibold text-white text-center">
            Create Account
          </h2>

          <p className="text-[#AAAAAA] text-center mt-2 mb-8">
            Join VidTube and start watching
          </p>

          <form className="space-y-5" onSubmit={handleFormSubmit}>

            {/* Full Name */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullname}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA] transition-colors"
              />

             {fieldErrors.fullname && (
    <p className="text-red-400 text-sm mt-2">
        {fieldErrors.fullname}
    </p>
)}
            </div>
            

            {/* Username */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">
                Username
              </label>

              <input
                type="text"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA] transition-colors"
              />
              {fieldErrors.username && (
    <p className="text-red-400 text-sm mt-2">
        {fieldErrors.username}
    </p>
)}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA] transition-colors"
              />
              {fieldErrors.email && (
    <p className="text-red-400 text-sm mt-2">
        {fieldErrors.email}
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
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 pr-12 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA] transition-colors"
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

      {fieldErrors.passwordLength && (
    <p className="text-red-400 text-sm mt-2">
        {fieldErrors.passwordLength}
    </p>
)}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-[#252525] border border-[#404040] rounded-lg px-4 py-3 pr-12 text-white placeholder:text-[#666666] outline-none focus:border-[#AAAAAA] transition-colors"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AAAAAA] hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
    <p className="text-red-400 text-sm mt-2">
        {fieldErrors.confirmPassword}
    </p>
)}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled= {isSubmiting}
              className="w-full bg-white hover:bg-[#DDDDDD] text-black font-semibold py-3 rounded-lg transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmiting ? (<span className="h-5 w-5 rounded-full border-2 border-black/30 border-t-black animate-spin" />) : ("Create Account")}
            </button>

          </form>

          {/* Login Navigation */}
          <p className="text-[#AAAAAA] text-sm text-center mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-white font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>

        </div>

        {/* Footer */}
        <p className="text-[#666666] text-xs text-center mt-6">
          © 2026 VidTube
        </p>

      </div>

    </div>
  );
};

export default Register;
