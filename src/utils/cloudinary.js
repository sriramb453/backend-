import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloudinary = async (filePath, folder) => {
    try {
        if(!filePath || !folder) {
            throw new Error("File path and folder are required for Cloudinary upload.");
        }
        const result = await cloudinary.uploader.upload(filePath, {
            folder: folder,
            resource_type: "auto"
        });
        console.log("Cloudinary upload result:", result);
        return result.secure_url;
    } catch (error) {
        fs.unlinkSync(filePath); 
        return null;
    }
}
     
export { uploadToCloudinary };
export default cloudinary;
