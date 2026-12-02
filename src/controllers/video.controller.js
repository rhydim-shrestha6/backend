import { Video } from "../models/video.model.js"

const uploadVideo = async (req, res) => {
    try {
        const { title, description, videoFile, thumbnail, duration } = req.body

        if (!title || !videoFile || !thumbnail || !duration) {
            return res.status(400).json({
                message: "Required fields are missing"
            })
        }

        const video = await Video.create({
            title,
            description,
            videoFile,
            thumbnail,
            duration,
            owner: req.user._id
        })

        return res.status(201).json({
            message: "Video uploaded successfully",
            video
        })

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        })
    }
}

const getAllVideos = async (req, res) => {
    try {
        const videos = await Video.find()

        return res.status(200).json(videos)

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        })
    }
}

const getVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id)

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            })
        }

        video.views += 1
        await video.save()

        return res.status(200).json(video)

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        })
    }
}

const deleteVideo = async (req, res) => {
    try {
        const video = await Video.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        })

        if (!video) {
            return res.status(404).json({
                message: "Video not found or unauthorized"
            })
        }

        return res.status(200).json({
            message: "Video deleted successfully"
        })

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        })
    }
}

export { uploadVideo, getAllVideos, getVideo, deleteVideo }