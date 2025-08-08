const express = require('express')

const userRouter = express.Router()

//处理函数进行封装
const router_handler = require('../router_handler/user')


const expressJoi = require('@escook/express-joi')

//2.导入需要的验证规则对象
const { reg_login_schema } = require('../schema/user')


//注册路由
userRouter.post('/reguser', expressJoi(reg_login_schema), router_handler.regUser)

userRouter.post('/login', expressJoi(reg_login_schema), router_handler.loginUser)

userRouter.get('/deletecate/:id', expressJoi(delete_cate_schema),)
module.exports = userRouter