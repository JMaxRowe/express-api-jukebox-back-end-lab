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
        return res.status(200).json(tracks)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'A server error occurred'})
    }
})

router.get("/:trackId", async(req, res) => {
    try {
        const {trackId} = req.params
        const track = await Track.findById(trackId)
        if (!track) return res.status(404).json({ message: 'Track not found' })
        return res.status(200).json(track)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'A server error occurred'})
    }
})

router.put("/:trackId", async(req, res) => {
    try {
        const {trackId} = req.params
        const track = await Track.findById(trackId)
        if (!track) return res.status(404).json({ message: 'Track not found' })

        const updatedTrack = await Track.findByIdAndUpdate(trackId, req.body, {
            returnDocument: 'after'
        })
        return res.status(200).json(updatedTrack)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'A server error occurred'})
    }
})

router.delete("/:trackId", async(req, res) =>{
    const {trackId} = req.params
    const track = await Track.findById(trackId)
    if(!track) return res.status(404).json({message: 'track not found'})

    await Track.findByIdAndDelete(trackId)
    return res.sendStatus(204)
})
export default router