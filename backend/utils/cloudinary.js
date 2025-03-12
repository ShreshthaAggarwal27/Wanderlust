import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadToCloudinary = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: "trip-images", // Optional: Organize images in a folder
    });
    fs.unlinkSync(file.path); // Delete the file from the server after upload
    return result.secure_url; // Return the image URL
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    throw error;
  }
};