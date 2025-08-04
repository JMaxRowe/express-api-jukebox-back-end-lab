import express from 'express'
import morgan from 'morgan'
import mongoose from 'mongoose'
import 'dotenv/config'
import cors from 'cors'

import trackRouter from "./controllers/tracks.js"

const app = express()
const port = process.env.PORT || 3000



app.use(cors())
app.use(express.json())
app.use(morgan('dev'))


app.use('/api/tracks', trackRouter)


const startServers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log(`🔒 Database connected`)
        app.listen(port, () => console.log(`🚀 Server up and running on port ${port}`))
    } catch (error) {
        console.log(error)
    }
}
startServers()