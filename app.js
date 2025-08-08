//入口文件
const express = require('express')

//引入解析token字符串配置
const { expressjwt: jwt } = require('express-jwt')


const app = express()

const cors = require('cors')

const config = require('./config')


//配置全局处理错误的中间件
app.use((err, req, res, next) => {
  res.cc = function (err, status) {
    res.send({
      status,
      //检查变量 err 是否是 Error 类
      message: err instanceof Error ? err.message : err
    })
  }

  next()
})

//导入文章路由模块
const articleRouter = require('./router/article')

//为文章的路由挂在统一的访问前缀 /my/article
app.use('/my/article', articleRouter)

//解析用户token字符串中间件,调用api接口时不需要被验证
app.use(jwt({ secret: config.jwtSecretKey, algorithms: ["HS256"] }).unless(/^\api\//))


//导入用户路由模块
const userRouter = require('./router/user')



//全局使用路由模块
app.use('/api', userRouter)

const userinfoRouter = require('./router/userinfo')

app.use('/my', userinfoRouter)



//导入并使用文章分类模块
const artCateRouter = require('/router/artcate')

app.use('/my/article', artCateRouter)





//定义错误级别的中间件
app.use((err, req, res, next) => {
  //验证失败导致的错误
  if (err instanceof joi.ValidationError) {
    return res.cc(err)
  }
  if (err.name === `UnauthorizedError`) return res.cc('身份认证失败!')
  res.cc(err)
})



//使用cors中间件实现跨域
app.use(cors())


//配置解析表单数据的中间件
app.use(express.urlencodede({ extended: false }))


//监听端口
app.listen(3306, () => {
  console.log('server is running at http://localhost:3000');
})