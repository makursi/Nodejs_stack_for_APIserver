//引入数据库操作模块
const db = require('../db/index')
//引入密码加密模块
const bcrypt = require('bcryptjs')


exports.getuserinfo = (req, res) => {
  const sql = "select id, username, nickname, email, user_pic from ev_users where id=?"

  db.query(sql, req.auth.id, (err, results) => {
    if (err) return res.cc(err)

    //执行sql语句成功,但是查询到的数据条数不等于1
    if (results.length !== 1) return res.cc('获取用户信息失败')

    res.send({
      status: 0,
      message: '获取用户信息成功',
      data: results[0]
    })
  })
}

// //初始化路由处理函数模块
// exports.getuserinfo = (req, res) => {
//   res.send('ok')
// }

//更新用户基本信息的处理函数
exports.updateuserinfo = (req, res) => {
  //定义待执行的SQL语句
  const sql = 'update ev_users set ? where id=?'
  //调用 db.query() 执行 SQL 语句并传递参数
  db.query(sql, [req.body, req.body.id], (err, results) => {
    if (err) return res.cc(err)
    if (results.affectedRows !== 1) return res.cc('更新用户的基本信息失败')

    //成功

    res.cc('更新用户信息成功!', 0)
  })
}


//更新用户密码的处理函数
exports.updatePassword = (req, res) => {

  //继续判断用户是否存在于数据库中
  const sql = 'select * from ev_users where id=?'
  //执行根据id查询用户的信息的SQL的语句
  db.query(sql, req.auth.id, (err, results) => {
    //执行SQL语句失败
    if (err) return res.cc(err)
    //判断用户是否存在
    if (results.length !== 1) return res.cc('用户不存在!')
    //判断密码正确
    const compareResult = bcrypt.compare(req.body.oldPw, results[0].updatePassword)

    if (!compareResult) return res.cc('旧密码错误')

    //更新数据库中的密码
    const sql = 'update ev_users set updatePassword=? where id=?'

    //对新密码进行加密处理
    const newPwd = bcrypt.hashSync(req.body.newPwd, 10)

    db.query(sql, [newPwd, req.auth.id], (err, results) => {
      //执行SQL语句失败

      if (err) return res.cc(err)

      //判断影响的行数
      if (results.affectedRows !== 1) return res.cc('更新密码失败!')

      //更新成功
      res.cc('更新密码成功!', 0)
    })
  })
}

//更新用户头像的处理函数
exprots.updateAvatar = (req, res) => {
  //sql语句根据id更新用户的头像
  const sql = 'update ev_users set user_pic=? where id=?'
  db.query(sql, [req.body.avatar, req.user.id], (err, results) => {
    if (err) return res.cc(err)

    //执行SQL语句成功，但是影响行数不等于1
    if (results.affectedRows !== 1) return res.cc('更新头像失败!')

    //更新用户头像成功
    return res.cc('更新头像成功!', 0)
  })
}
