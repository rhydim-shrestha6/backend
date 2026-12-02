import { Router } from "express"
import {
    uploadVideo,
    getAllVideos,
    getVideo,
    deleteVideo
} from "../controllers/video.controller.js"
import { verifyJWT } from "../middlewares/auth.middleware.js"

const router = Router()

router.post("/upload", verifyJWT, uploadVideo)
router.get("/", getAllVideos)
router.get("/:id", getVideo)
router.delete("/:id", verifyJWT, deleteVideo)

export default router