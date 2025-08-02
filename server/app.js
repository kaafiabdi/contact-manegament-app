import express from "express"
import mongoDb from "./database/db.js"
import router from "./routes/rout.js"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config()
const app = express()
app.use(cors())

mongoDb()

app.use(express.json())
app.use('/contactmaneger', router)

const port = 1000
app.listen(port, (req,res)=>{
    console.log("server listening on port",+port);
})