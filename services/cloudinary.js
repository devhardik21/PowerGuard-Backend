import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import fs from "fs/promises";
dotenv.config();

console.log("cloud name :", process.env.CLOUDINARY_CLOUD_NAME);

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

const UploadOnCloudinary = async (LocalUrl) => {
    if (!LocalUrl) {
        console.log("No local url found to upload on the cloudinary");
        return null;
    }
    try {
        const response = await cloudinary.uploader.upload(LocalUrl, {
            resource_type: "auto",
        });

        console.log("Upload on cloud successfull", response.url);
        return response.url;
    } catch (error) {
        console.log("directly to the catch block of the upload cloudinary", error);
        throw new Error(`Catch block of upload in cloudinary ${error}`);
    } finally {
        // Remove the locally saved temporary file
        try {
            await fs.unlink(LocalUrl);
        } catch (unlinkError) {
            console.error(`Failed to delete local file: ${LocalUrl}`, unlinkError);
        }
    }
};

export { UploadOnCloudinary };