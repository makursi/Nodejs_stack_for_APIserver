//定义验证规则模块
const joi = require('joi')

//定义分类名称和分类别名的规则
const name = joi.string().required()

const alias = joi.string().alphanum().required()


const id = joi.number().integer().min(1).required()

//定义更新分类的规则
const update_name = joi.string().required()
const update_alias = joi.string().alphanum().required()

//定义添加分类的路由规则

exports.add_cate_schema = {
  body: {
    name,
    alias
  }
}

//定义删除分类的路由规则

exports.delete_cate_schema = {
  params: {
    id,
  }
}

//定义根据id获取分类的路由规则

exports.get_cate_schema = {
  params: {
    id,
  }
}

//定义更新分类的路由规则
exports.update_cate_schema = {
  body: {
    id,
    name: update_name,
    alias: update_alias
  }
}
