const db = require('../db/index')

//导入全局配置文件
const config = require('../config')

//导入生成jsonwebtoken的包
const token = require('jsonwebtoken')

//导入bcrypt对密码进行加密
const bcrypt = require('bcryptjs')

//封装处理函数一---regUser
export const regUser = (req, res) => {
  //1.检测用户信息是否合法
  const userinfo = req.body

  //添加条件:非空可行
  // if (!userinfo.username || !userinfo.password) {
  //   return res.cc(err)
  // }

  const sqlStr = `SELECT * FROM ev_users WHERE username=?`

  db.query(sqlStr, [userinfo.username], (err, result) => {
    if (err) {
      return res.send({ status: 1, msg: err.message })
    }
    if (result.length > 0) {
      return res.cc('注册用户失败，请稍后再试')
    }


    //调用bcrypt.hashSync()对密码进行加密
    userinfo.password = bcrypt.hashSync(userinfo.password, 10)


    //定义插入新用户的sql语句
    const sql = 'insert into ev_users set ?'

    db.query(sql, { username: userinfo.username, password: userinfo.password }, (err, results) => {
      //判断sql语句是否执行成功
      if (err) { return res.cc(err) }

      if (result.affectedRows === 1) {
        res.cc('注册用户失败，请稍后再试')
      }
      res.cc('注册成功')
    })
  })
  res.send('注册成功')
}


// 封装处理函数二---loginUser
//登录的逻辑是: SQL语句是否执行成功 -> 用户名是否存在 -> 密码是否正确 -> 处理token中的信息对象,去除密码和头像图片，并生成密钥 -> 生成token -> 响应客户端
export const loginUser = (req, res) => {

  //1.接受表单数据
  const userinfo = req.body

  //2.定义SQL语句
  const sql = `SELECT * FROM ev_users WHERE username=?`

  //3.执行SQL语句
  db.query(sql, [userinfo.username], (err, results) => {
    if (err) { return res.cc(err) }
    if (results.length !== 1) {
      return res.cc('登录失败')
    }

    //第一个参数为用户提交的密码，第二个参数为数据库中的密码
    const compareResults = bcrypt.compareSync(userinfo.password, result[0].password)

    if (!compareResults) {
      return res.cc('登录失败')
    }



    //优化用户信息
    const user = ({ ...result[0], password: ``, user_pic: `` })

    //生成用户的token字符串
    //组成部分: Header,Payload,Signature
    //引入config中的jwtSecretKey
    const userToken = token.sign(user, config.jwtSecretKey, { expiresIn: config.expiresIn })

    //调用res.send()将Token响应给客户端
    res.send({
      status: 0,
      msg: '登录成功!',
      token: Bearer + userToken
    })
  })
}