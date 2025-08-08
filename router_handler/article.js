const db = require('../db/index')


//发布文章
const addArticle = exports.addArticle = (req, res) => {

  const sql = 'insert into ev_article set ?'

  db.query(sql, req.body, (err, results) => {
    if (err) return res.cc(err)
    if (results.affectedRows !== 1) return res.cc('发布文章失败')
    res.cc('发布文章成功', 200)
  })
}


