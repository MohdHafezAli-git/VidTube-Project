import axios from 'axios'

const getAllVideos = async() =>{
    try {
        const response = await axios.get("http://localhost:8000/api/v1/videos/all-videos")
        return response.data
    } catch (error) {
        console.log("Error fetching videos",error);
        throw error
    }
} 

const getVideoById = async(videoId) => {
    try {
        const response = await axios.get(`http://localhost:8000/api/v1/videos/v/${videoId}`)
        return response.data.data
    } catch (error) {
        console.log("Error fetching video",error);
        throw error
    }
}

const toggleSubscription = async(channelId) => {
    try {
        const response = await axios.post(
            `http://localhost:8000/api/v1/subscriptions/toggle-subs/${channelId}`,
            {},
            {
               withCredentials: true
            }
        )
        return response.data.data
    } catch (error) {
        console.log("Error fetching toggle subscription", error);
        throw error
    }
}

const checkSubscriptions = async(channelId) => {
    try {
        const response = await axios.get(`http://localhost:8000/api/v1/subscriptions/check/${channelId}`,
            {
                withCredentials: true,
            },
        )
        return response.data.data
    } catch (error) {
        console.log("Error fetching subsciptions", error);
        throw error
    }
}

const subscribersCount = async(channelId) => {
    try {
        const response = await axios.get(`http://localhost:8000/api/v1/subscriptions/subscribers/${channelId}`)
        return response.data.data
    } catch (error) {
        console.log("Error fetching subscribers count", error);
        throw error
    }
}

export { getAllVideos, getVideoById, toggleSubscription, checkSubscriptions, subscribersCount }