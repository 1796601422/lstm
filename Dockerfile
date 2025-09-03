# 多阶段构建 Dockerfile for LSTM 可视化平台
# 阶段 1: 构建应用
FROM node:18.17.0-alpine as build

# 设置工作目录
WORKDIR /app

# 复制 package 文件
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制源代码
COPY . .

# 构建应用
RUN npm run build

# 阶段 2: 生产环境
FROM node:18.17.0-alpine

# 安装 serve 全局包
RUN npm install -g serve

# 设置工作目录
WORKDIR /app

# 从构建阶段复制构建产物
COPY --from=build /app/build ./build

# 暴露端口
EXPOSE 3000

# 启动命令
CMD ["serve", "-s", "build", "-l", "3000"]
