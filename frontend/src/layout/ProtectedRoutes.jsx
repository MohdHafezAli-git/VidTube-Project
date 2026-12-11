import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const ProtectedRoutes = () => {
    const {isAuthenticated, loading} = useAuth()

    if (loading){
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-neutral-700 border-t-white rounded-full animate-spin" />
            </div>
        )
    }

    if (!isAuthenticated){
        return <Navigate to={"/login"} replace />
    }

    return <Outlet />
}

export default ProtectedRoutes