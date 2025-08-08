# API 服务器项目

## 项目概述
这是一个基于 Express.js 构建的 API 服务器，主要用于处理文章分类、文章管理、用户管理等功能。系统采用模块化设计，包含路由、路由处理函数、数据验证和数据库操作等模块。

## 技术栈
- Node.js
- Express.js
- MySQL
- JWT (JSON Web Token)：用于身份验证
- Joi：用于数据验证
- CORS：用于跨域请求处理

## 项目结构
```
api_server/
├── .gitignore
├── .trae/
│   └── .ignore
├── app.js              # 应用入口文件
├── config.js           # 配置文件，包含JWT密钥等
├── db/
│   └── index.js        # 数据库连接配置
├── package-lock.json
├── package.json
├── router/             # 路由定义
│   ├── artcate.js      # 文章分类路由
│   ├── article.js      # 文章路由
│   ├── user.js         # 用户路由
│   └── userinfo.js     # 用户信息路由
├── router_handler/     # 路由处理函数
│   ├── artcate.js      # 文章分类处理函数
│   ├── article.js      # 文章处理函数
│   ├── user.js         # 用户处理函数
│   └── userinfo.js     # 用户信息处理函数
└── schema/             # 数据验证规则
    ├── artcate.js      # 文章分类验证规则
    └── user.js         # 用户验证规则
```

## 核心业务逻辑

### 1. 用户管理
- 用户注册与登录
- 身份验证与授权（使用JWT）
- 用户信息管理

### 2. 文章分类管理
- **获取文章分类列表**：查询所有未删除的文章分类
- **添加文章分类**：添加新的文章分类，包含名称和别名，需进行唯一性验证
- **删除文章分类**：逻辑删除（将is_delete标记为1）
- **根据ID获取文章分类**：查询指定ID的文章分类详情
- **更新文章分类**：更新文章分类信息，需进行唯一性验证

### 3. 文章管理
- 文章的创建、查询、更新和删除（逻辑删除）
- 文章与分类的关联

## API 接口说明

### 用户相关接口
- 基础路径：`/api`
- 包含用户注册、登录等功能

### 用户信息相关接口
- 基础路径：`/my`
- 包含获取、更新用户信息等功能
- 需要身份验证

### 文章分类相关接口
- 基础路径：`/my/article`
- 需要身份验证
- `/cates`：获取文章分类列表
- `/addcates`：添加文章分类
- `/deletecate/:id`：删除文章分类
- `/cates/:id`：根据ID获取文章分类
- `/updatecate`：更新文章分类

### 文章相关接口
- 基础路径：`/my/article`
- 需要身份验证
- 包含文章的增删改查等功能

## 数据库设计
主要表结构：
1. `ev_users`：用户表
2. `ev_article_cate`：文章分类表，包含字段：
   - `id`：分类ID
   - `name`：分类名称
   - `alias`：分类别名
   - `is_delete`：删除标记（0表示未删除，1表示已删除）
   - 其他字段（创建时间、更新时间等）
3. `ev_articles`：文章表（推测）

## 安装说明
1. 克隆或下载项目代码
2. 安装依赖：
   ```bash
   npm install
   ```
3. 配置数据库连接：
   修改 `db/index.js` 文件中的数据库连接信息
4. 启动服务器：
   ```bash
   node app.js
   ```

## 使用说明
1. 服务器启动后，默认监听端口 3306
2. 使用 API 测试工具（如 Postman）调用相关接口
3. 访问需要身份验证的接口时，需在请求头中添加 `Authorization` 字段，值为 `Bearer token值`
4. 登录成功后会返回 token，有效期为24小时

## 注意事项
1. 确保已安装 Node.js 和 MySQL
2. 数据库连接信息需正确配置
3. 开发环境下建议使用 nodemon 实现热重载
   ```bash
   npm install -g nodemon
   nodemon app.js
   ```