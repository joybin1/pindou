#!/bin/bash

# 拼豆图纸作品集网站 - GitHub 部署脚本
# 使用方法：
# 1. 先在 GitHub 创建一个新仓库（不要初始化）
# 2. 复制仓库地址（如：https://github.com/你的用户名/仓库名.git）
# 3. 运行此脚本

echo "=== 拼豆图纸作品集网站部署脚本 ==="
echo ""

# 检查是否已初始化 git
if [ ! -d ".git" ]; then
    echo "正在初始化 Git 仓库..."
    git init
fi

# 添加所有文件
echo "正在添加文件..."
git add .

# 提交代码
echo "正在提交代码..."
git commit -m "初始版本：拼豆图纸作品集网站"

# 提示用户输入仓库地址
echo ""
echo "请先在 GitHub 创建一个新仓库（不要勾选初始化选项）"
echo "然后复制仓库地址，格式如：https://github.com/用户名/仓库名.git"
echo ""
read -p "请输入您的 GitHub 仓库地址: " repo_url

# 连接远程仓库
echo "正在连接远程仓库..."
git remote add origin "$repo_url"

# 推送到 GitHub
echo "正在推送到 GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "=== 推送完成！==="
echo ""
echo "接下来请："
echo "1. 访问 https://vercel.com"
echo "2. 用 GitHub 账号登录"
echo "3. 点击 'Add New Project'"
echo "4. 导入您的仓库"
echo "5. 点击 Deploy，等待部署完成"
echo ""
echo "部署完成后，您将获得一个全球可访问的网站地址！"
