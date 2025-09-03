# Render 部署指南

本文档介绍如何将 LSTM 可视化平台部署到 Render 云平台。

## 📋 部署前准备

### 1. 确保项目文件完整
确保以下文件存在于项目根目录：
- `render.yaml` - Render 部署配置文件
- `.nvmrc` - Node.js 版本指定文件
- `public/_redirects` - 客户端路由重定向配置
- `package.json` - 已添加 serve 依赖

### 2. 推送代码到 Git 仓库
```bash
git add .
git commit -m "Add Render deployment configuration"
git push origin main
```

## 🚀 部署步骤

### 方法一：使用 render.yaml 自动部署（推荐）

1. **登录 Render**
   - 访问 [render.com](https://render.com)
   - 使用 GitHub 账号登录

2. **创建新服务**
   - 点击 "New +" 按钮
   - 选择 "Web Service"
   - 连接你的 GitHub 仓库

3. **配置部署**
   - Repository: 选择你的项目仓库
   - Branch: `main`
   - Root Directory: 留空（使用根目录）
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npx serve -s build -l $PORT`

4. **环境变量设置**
   ```
   NODE_VERSION=18.17.0
   CI=false
   ```

5. **点击 "Create Web Service"**

### 方法二：手动配置部署

如果不使用 render.yaml，可以手动配置：

1. **基本设置**
   - Name: `lstm-visualization-platform`
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npx serve -s build -l $PORT`

2. **高级设置**
   - Node Version: `18.17.0`
   - Auto-Deploy: `Yes`
   - Health Check Path: `/`

## ⚙️ 配置文件说明

### render.yaml
```yaml
services:
  - type: web
    name: lstm-visualization-platform
    env: node
    plan: free                    # 使用免费计划
    buildCommand: npm install && npm run build
    startCommand: npx serve -s build -l 10000
    healthCheckPath: /
    envVars:
      - key: NODE_VERSION
        value: 18.17.0
      - key: CI
        value: false              # 禁用 CI 模式避免构建警告导致失败
    autoDeploy: true
    branch: main
    rootDir: .
```

### .nvmrc
指定 Node.js 版本为 18.17.0，确保构建环境一致性。

### public/_redirects
```
/*    /index.html   200
```
处理 React Router 的客户端路由，将所有请求重定向到 index.html。

## 🔧 常见问题解决

### 1. 构建失败
- **问题**: npm install 或 build 失败
- **解决**: 检查 package.json 依赖版本，确保 Node.js 版本兼容

### 2. 路由不工作
- **问题**: 直接访问子路由返回 404
- **解决**: 确保 `public/_redirects` 文件存在且配置正确

### 3. 静态资源加载失败
- **问题**: CSS、JS 文件 404
- **解决**: 检查 `package.json` 中的 `homepage` 字段，或使用相对路径

### 4. 内存不足
- **问题**: 构建过程中内存溢出
- **解决**: 
  ```bash
  # 在 build 命令中增加内存限制
  NODE_OPTIONS="--max-old-space-size=4096" npm run build
  ```

## 📊 性能优化建议

### 1. 启用压缩
Render 自动启用 gzip 压缩，无需额外配置。

### 2. 缓存策略
静态资源会自动设置适当的缓存头。

### 3. CDN 加速
免费计划包含全球 CDN 分发。

## 🌍 部署后验证

部署完成后，访问提供的 URL 检查：

1. **首页加载** - 确保主页正常显示
2. **路由导航** - 测试各个页面切换
3. **交互功能** - 验证 LSTM 构建器和预测演练功能
4. **响应式设计** - 在不同设备上测试界面
5. **性能检查** - 使用浏览器开发工具检查加载时间

## 📝 部署后维护

### 自动部署
推送到 main 分支会自动触发重新部署：
```bash
git add .
git commit -m "Update features"
git push origin main
```

### 查看日志
在 Render 控制台可以查看：
- 构建日志
- 运行时日志
- 性能指标

### 域名配置
免费计划提供 `*.onrender.com` 子域名，付费计划支持自定义域名。

## 🎯 成功部署检查清单

- [ ] render.yaml 配置文件已创建
- [ ] .nvmrc 文件指定 Node.js 版本
- [ ] public/_redirects 文件处理路由
- [ ] package.json 添加 serve 依赖
- [ ] 代码已推送到 GitHub
- [ ] Render 服务已创建并连接仓库
- [ ] 部署状态显示 "Live"
- [ ] 网站可以正常访问
- [ ] 所有功能正常工作

## 🆘 获取帮助

如果遇到问题：
1. 查看 Render 控制台的构建和运行时日志
2. 参考 [Render 官方文档](https://render.com/docs)
3. 检查 GitHub 仓库的 Actions/Workflows

---

🎉 **部署完成后，您的 LSTM 可视化平台将在全球范围内可访问！**
