import express from "express"
import serviceRoutes from "./src/routes/serviceRoutes.js";
import path from "path"
import fileUpload from "express-fileupload"
import { fileURLToPath } from "url";


import connectDB from "./src/config/db.js"


import userRoutes from "./src/routes/userRoutes.js"


const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)



const app = express()

connectDB()

app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))



app.use("/api/service" , serviceRoutes)
app.use("/api/user" , userRoutes)



const PORT = 6000

app.listen(PORT, ()=>{
    console.log("Сервер успешно запущен на порту: " + PORT);
    
})

