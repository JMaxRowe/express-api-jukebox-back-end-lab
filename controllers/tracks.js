import express from 'express'
import Track from '../models/track.js'

const router = express.Router()

router.post("", async(req, res) => {
    try {
        const track = await Track.create(req.body)
        return res.status(201).json(track)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'A server error occurred'})
    }
})

router.get("", async(req, res) =>{
    try {
        const tracks = await Track.find()
        return res.json(tracks)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'A server error occurred'})
    }
})

export default router