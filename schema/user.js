//导入验证规则的包
const joi = require('joi')

const username = joi.string().alphanum().min(1).max(10).required()

const password = joi.string().pattern(/^[\S]{6,12}$/).required()

//定义验证注册和登录表单数据的规则对象
exports.reg_login_schema = {
  body: {
    username,
    password,
  }
}




//定义id,nickname,email的验证规则
const id = joi.number().integer().min(1).required()
const nickname = joi.string().required()
const email = joi.string().email().required()


//验证规则对象-更新用户基本信息
exports.update_userinfo_schema = {
  body: {
    id,
    nickname,
    email,
  }
}

//验证规则对象-更新密码
exports.update_password_schema = {
  body: {
    oldPwd: password,
    //joi.ref()规则与oldPwd字段进行对比,如果两个值不相同,则验证失败
    //joi.not()规则与oldPwd字段进行对比,如果两个值相同,则验证失败
    //相当于 newPwd !== oldPwd
    newPwd: joi.not(joi.ref('oldPwd')).concat(password)
  }
}

//定义用户头像规则
const avatar = joi.string().dataUri().required()

//验证规则对象-更新用户头像
exports.update_avatar_schema = {
  body: {
    avatar
  }
}
