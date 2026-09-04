const multer =require("multer")


const upload=multer({
    storage:multer.memoryStorage(),
    Limits:{
        fieldSize:3*1024*1024
    }
})
module.exports=upload