const express = require('express')

const router = express.Router()


const articleHandler = require('../router_handler/article')

//发布新文章
router.post('/add', articleHandler.addArticle)

module.exports = router