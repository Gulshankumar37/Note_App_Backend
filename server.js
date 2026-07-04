import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import noteRoutes from './routes/note.routes.js'

dotenv.config()
const app = express();

//database conection code
try{
    mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to database")
}
catch(err){
    console.log("error connecting to MongoDB: ",err);
}

//Routing middleware
app.use(cors())
app.use(express.json())
app.use("/api/v1/noteapp/",noteRoutes)


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});