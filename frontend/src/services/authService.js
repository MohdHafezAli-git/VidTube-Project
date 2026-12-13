import axios from "axios"

const postUserDetails = async(userData) => {
    try {
        const response = await axios.post(
            "http://localhost:8000/api/v1/users/register",
            userData,
            {
                withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        console.log("Error registering user", error);
        throw error
    }
}


const loginUser = async(userData) => {
    try {
        const response = await axios.post("http://localhost:8000/api/v1/users/login",
            userData,
            {
                withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        console.log("Error user login", error)
        throw error
    }
}

const getCurrentUser = async() => {
    try {
        const response = await axios.get("http://localhost:8000/api/v1/users/current-user",
            {
                withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        if (error.response?.status === 401){
            return null
        }
        console.log("Error fetching current user", error)
        throw error
    }
}

const logoutUser = async() => {
    try {
        const response = await axios.post("http://localhost:8000/api/v1/users/logout",
            {},
            {
                withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        console.log("Error logging out user", error)
        throw error
    }
}

const updateCoverImage = async(formData) => {
    try {
        const response = await axios.patch("http://localhost:8000/api/v1/users/cover-image",
            formData,
            {
                withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        console.log("Error updating cover image", error);
        throw error
    }
}

const updateAvatar = async(formData) => {
    try {
        const response = await axios.patch("http://localhost:8000/api/v1/users/avatar",
            formData,
            {
                withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        console.log("Error fetching avatar", error);
        throw error
    }
}

export {postUserDetails, loginUser, getCurrentUser, logoutUser, updateCoverImage, updateAvatar}