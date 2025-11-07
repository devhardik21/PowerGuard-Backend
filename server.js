import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { ConnectDB } from "./db/db.js";
import { upload } from "./middleware/multer.middleware.js";
import { Postquery } from "./api/postquery.api.js";
dotenv.config()

const app = express()  ; 

app.use(cors()) ; 
ConnectDB() ; 
// Middleware to parse JSON bodies. This is a common requirement for APIs.
app.use(express.json());

// A simple route to test if the server is up and running
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.post('/api/query',upload.single("myimg"),Postquery) ; 

const PORT = process.env.PORT || 5000;
console.log(PORT);


app.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}...`)
});
