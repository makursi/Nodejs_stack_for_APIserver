//文章分类路由模块
const express = require('express')

const router = express.Router()

// 导入文章分类的路由处理函数模块
const artCate_handler = require('../router_handler/artcate')
const expressJoi = require('@escook/express-joi')

const { add_cate_schema } = require('../schema/artcate')

const { delete_cate_schema } = require('../schema/artcate')
const { get_cate_schema } = require('../schema/artcate')
const { update_cate_schema } = require('../schema/artcate')
//获取文章分类列表数据的路由
router.get('/cates', artCate_handler.getArtGates)

//定义添加文章分类的路由
router.post('/addcates', expressJoi(add_cate_schema), artCate_handler.addArtCate)

//定义删除文章分类的路由
router.get('/deletecate/:id', expressJoi(delete_cate_schema), artCate_handler.deleteCateByid)

//定义根据id获取文章的路由
router.get('/cates/:id', expressJoi(get_cate_schema), artCate_handler.getArtCateByid)

//定义更新文章分类的路由
router.post('updatecate', expressJoi(update_cate_schema), artCate_handler.updateCateById)


module.exports = router
