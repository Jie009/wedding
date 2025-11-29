# Wedding Invitation Website

Steven & Elaine 婚礼邀请函网站

## 部署到 Render

### 方法一：通过 GitHub 部署（推荐）

1. **创建 GitHub 仓库**
   - 在 GitHub 上创建新仓库
   - 将所有文件上传到仓库

2. **在 Render 上创建账户**
   - 访问 [render.com](https://render.com)
   - 使用 GitHub 账户登录

3. **创建新的静态网站**
   - 点击 "New +" → "Static Site"
   - 连接你的 GitHub 仓库
   - 配置如下：
     - **Name**: wedding-invitation（或任意名称）
     - **Build Command**: 留空（静态网站不需要构建）
     - **Publish Directory**: 留空或填写 `.`（根目录）

4. **部署**
   - 点击 "Create Static Site"
   - Render 会自动部署你的网站
   - 部署完成后会获得一个 URL（例如：`your-site.onrender.com`）

### 方法二：直接上传（如果支持）

1. 访问 [render.com](https://render.com) 并登录
2. 点击 "New +" → "Static Site"
3. 选择 "Upload" 选项（如果可用）
4. 上传项目文件夹
5. 配置并部署

## 注意事项

- 确保所有资源文件（图片、音频）都在项目中
- Google Apps Script URL 需要在部署后更新（如果域名改变）
- 静态网站部署是免费的，但会有一些限制（如冷启动时间）

