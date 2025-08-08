//数据库模块
const mysql = require('mysql')

const db = mysql.createpool({
  host: `127.0.0.1`,
  port: `3306`,
  user: `root`,
  password: `admin123`,
  datebase: `my_db_01`
})

module.exports = db


// 个人拓展部分
// function queryRepeat() {
//   const queryStr = 'SELECT * FROM ev_users'
//   //重复查询操作
//   db.query(queryStr, (err, results) => {
//     if (err) {
//       console.log(err);
//     }
//     if (results) {
//       console.log(results);
//     }
//   })
// }
// queryRepeat()

// module.exports = queryRepeat()