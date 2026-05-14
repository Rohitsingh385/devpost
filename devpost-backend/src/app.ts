import express from "express"
import type { Request, Response } from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import authRoutes from "./routes/auth.routes.js"
const app = express()


app.use(cors())
app.use(helmet())
app.use(morgan("dev"))
app.use(express.json())

app.get("/", (req, res)=> {
    
    res.status(201).json({message: "health ok"})
})


//Signup : POST
app.use("/api/auth", authRoutes)


export default app