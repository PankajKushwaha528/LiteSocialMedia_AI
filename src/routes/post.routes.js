const express = require('express');
const router = express.Router();
const authMiddlewares = require('../middlewares/auth.middlewares')
const multer = require('multer')
const postController = require('../controller/post.controller')
// POST - /api/posts [protected]
const upload = multer({storage:multer.memoryStorage()})
router.post('/',
    authMiddlewares,
    upload.single("image"),
    postController
);

module.exports=router