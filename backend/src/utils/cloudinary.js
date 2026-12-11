import { v2 as cloudinary } from 'cloudinary'
import { log } from 'console';
import fs from "fs"
import dotenv from "dotenv"

dotenv.config({
    path : "./src/.env"
})

// CLOUDINARY CONFIGURATION
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});


const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const isVideo = /\.(mp4|mov|avi|mkv|webm)$/i.test(localFilePath);

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: isVideo ? "video" : "image",
      ...(isVideo && {
        transformation: [
          { quality: "auto" },
          { fetch_format: "mp4" }
        ]
      })
    });

    console.log("Cloudinary uploaded:", response.url);

    fs.unlinkSync(localFilePath);

    return response;

  } catch (error) {
    console.log("Cloudinary error:", error);

    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return null;
  }
};

const deleteFromCloudinary = async(publicId) =>{
    try {
        const result = await cloudinary.uploader.destroy(publicId)
        console.log("Deleted from cloudinary");
        
    } catch (error) {
        console.log("Error deleting from cloudinary");
        return null
        
    }
}

export {uploadOnCloudinary, deleteFromCloudinary}