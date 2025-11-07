import mongoose from "mongoose";
const DbName = "HydroSmart";
const ConnectDB = async () => {
    try {
        const ConnectInstance = await mongoose.connect(
            `${process.env.MONGO_URI}/${DbName}`
        );
        console.log("Database has been connected successfully");
        // console.log(ConnectInstance);
    } catch (error) {
        console.log("We got an error connecting to the database");
        console.log(error);
    }
};

export { ConnectDB };