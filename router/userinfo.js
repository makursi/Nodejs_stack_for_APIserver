const express = require('express')

const userinfoRouter = express.Router()

//挂载路由

//导入路由处理函数模块
const userinfo_handle = require('../router_handler/userinfo')


const expressJoi = require('@escook/express-joi')

const { update_userinfo_schema, update_password_schema } = require('../schema/user')




//获取用户基本信息
userinfoRouter.get('/userinfo', expressJoi(update_userinfo_schema), userinfo_handle.getuserinfo)

userinfoRouter.post('/userinfo', expressJoi(update_userinfo_schema), userinfo_handle.updateuserinfo)

// 更新密码的路由
userinfoRouter.post('/updatepwd', expressJoi(update_password_schema), userinfo_handle.updatePassword)

userinfoRouter.post('/update/avatar', expressJoi(update_avatar_schema), userinfo_handle.updateAvatar)

module.exports = userinfoRouter