import Query from "../models/query.models.js";
import { UploadOnCloudinary } from "../services/cloudinary.js";

export const Postquery = async (req, res) => {
    try {
        const { description,latitude, longitude } = req.body;
        const image = req.file?.path ; 

        // Basic validation
        if (!description || !latitude || !longitude) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const imgUrl = await UploadOnCloudinary(image) ; 

        // Create new query document
        const newQuery = new Query({
            description,
            image : imgUrl,
            latitude,
            longitude
        });

        // Save to MongoDB
        await newQuery.save();

        res.status(201).json({
            success: true,
            message: "Query created successfully",
            data: newQuery
        });
    } catch (error) {
        console.error("Error creating query:", error);
        res.status(500).json({ message: "Server error" });
    }
}