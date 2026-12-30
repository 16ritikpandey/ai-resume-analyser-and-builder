const multer = require("multer")

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
})

function handleUploadError(err, req, res, next) {
    if (!(err instanceof multer.MulterError)) {
        return next(err)
    }

    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ message: "Resume must be 5 MB or smaller." })
    }

    res.status(400).json({ message: err.message })
}

module.exports = { upload, handleUploadError }
