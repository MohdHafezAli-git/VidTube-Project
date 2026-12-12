import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"


const GuestRoutes = () => {
    const {loading, isAuthenticated} = useAuth()

    if (loading){
        return <p>Loading...</p>
    }

    if (isAuthenticated){
        return <Navigate to={"/"} replace />
    }

    return <Outlet/>
}

export default GuestRoutes