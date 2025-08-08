//引入数据库
const db = require('../db/index')

//文章处理模块函数
exports.getArtGates = (req, res) => {
  //定义sql语句
  const sql = 'select * from ev_article_cate where is_delete=0 order by id asc'


  db.query(sql, (err, results) => {
    if (err) return res.cc(err)
    res.send({
      status: 0,
      message: '获取文章分类成功',
      //data会返回一个对象数组，里面包括了筛选的文章分类数据

      data: results
    })
  })
}

exports.addArtCate = (req, res) => {
  //定义查中重的sql语句
  const sql = 'select * from ev_article_cate where name=? or alias=?'
  //执行查重的sql语句
  db.query(sql, [req.body.name, req.body.alias], (err, results) => {
    if (err) return res.cc(err)

    //判断数据的length
    if (results.length === 2) return res.cc('分类名称与分类别名被占用')
    // length===1的情况
    if (results.length === 1 && results[0].name === req.body.name && results[0].alias === req.body.alias) return res.cc('分类名称和分类别名分别被占用')

    if (results.length === 1 && results[0].name === req.body.name) return res.cc('分类名称被占用')

    if (results.length === 1 && results[0].alias === req.body.alias) return res.cc('分类别名被占用')


    //实现新增文章分类的功能
    const sql = 'insert into ev_article_cate set ?'
    //执行插入文章分类的sql语句
    db.query(sql, req.body, (err, results) => {
      if (err) return res.cc(err)
      if (results.affectedRows !== 1) return res.cc('新增文章分类失败')
      res.cc('新增文章分类成功')
    })
  })
}


//根据文章id删除文章的函数
exports.deleteCateByid = (req, res) => {

  //定义sql语句
  const sql = 'update ev_article_cate set is_delete=1 where id=?'


  //affectedRows 是数据库操作结果对象中的一个属性，表示受 SQL 语句影响的行数。
  db.query(sql, req.params.id, (err, results) => {
    if (err) return res.cc(err)
    if (results.affectedRows !== 1) return res.cc('删除文章分类失败')
    res.cc('删除文章分类成功!', 0)
  })
}

//根据id获取文章的函数
exports.getArtCateByid = (req, res) => {

  //定义sql语句
  const sql = 'select * from ev_article_cate set is_delete=0 where id=?'

  //执行sql语句
  db.query(sql, req.params.id, (err, results) => {
    if (err) return res.cc(err)

    if (results.length !== 1) return res.cc('获取文章失败')

    //把数据响应给客户端
    res.send({
      status: 0,
      message: '获取文章成功',
      data: results[0]
    })

  })
}


//定义更新文章分类的函数
exports.updateCateById = (req, res) => {
  //定义查重sql语句
  //id=<>?  等于  id!==
  const sql = 'select * from ev_article_cate where id=<>? and (name=? or alias=?)'

  //执行查重操作
  db.query(sql, [req.body.id, req.body.name, req.body.alias], (err, results) => {
    if (err) return res.cc(err)

    //分类名称和分类别名都被占用
    if (results.length === 2) return res.cc('别名和名称都被占用')
    if (results.length === 1 && results[0].name === req.body.name && results[0].alias === req.body.alias)
      return res.cc('分类名称或分类别名被占用')

    // 分类名称或分类别名被占用
    if (results.length === 1 && results[0].name === req.body.name) return res.cc('分类名称被占用,请更换')
    if (results.length === 1 && results[0].alias === req.body.alias) return res.cc('分类别名被占用,请更换')


    //更新分类

    //定义更新分类的sql语句
    const sql = 'update ev_article_cate set ? where id=?'

    //执行更新分类的sql语句
    db.query(sql, [req.body, req.body.id], (err, results) => {
      if (err) return res.cc(err)
      if (results.affectedRows !== 1) return res.cc('更新分类失败')
      res.cc('更新分类成功')
    })
  })
}
