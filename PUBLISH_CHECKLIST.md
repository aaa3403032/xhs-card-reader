# GitHub 发布清单

## 1. 新建仓库

建议仓库名：

```text
xhs-card-reader
```

简介：

```text
把网页文章生成小红书风格知识卡片的 Chrome / Edge 扩展。
```

## 2. 上传文件

上传本目录除 `cardit-extension-v0.1.0.zip` 之外的所有文件到仓库根目录。

如果使用命令行，在这台机器上请用下面这组命令。
因为当前系统不允许我创建普通 `.git` 隐藏目录，所以 Git 数据库放在旁边的 `GitHub-01-gitdb` 目录里：

```bash
cd /Users/admin/Documents/小龙虾王/GitHub-01
git --git-dir=../GitHub-01-gitdb --work-tree=. remote add origin https://github.com/<你的用户名>/xhs-card-reader.git
git --git-dir=../GitHub-01-gitdb --work-tree=. push -u origin main
git --git-dir=../GitHub-01-gitdb --work-tree=. push origin v0.1.0
```

## 3. 创建 Release

Release 信息建议：

- Tag: `v0.1.0`
- Title: `CardIt v0.1.0`
- Attachment: `cardit-extension-v0.1.0.zip`

Release 描述：

```markdown
首个公开版本。

功能：
- 从当前网页文章提取正文
- 调用用户配置的 AI 服务生成小红书风格卡片
- 支持多种主题和比例
- 导出 PNG 图片 ZIP

安装：
下载附件并解压，在 Chrome / Edge 的扩展管理页选择“加载已解压的扩展程序”，选中 dist 文件夹。
```

## 4. 开启 GitHub Pages

仓库设置中进入 Pages：

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/root`

启用后，根目录的 `index.html` 会作为项目介绍页。
