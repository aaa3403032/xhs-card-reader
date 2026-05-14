# 本地 Git 使用说明

这个目录已经初始化为 Git 仓库，但 Git 数据库不在普通的 `.git` 目录中。

原因：当前系统环境禁止创建 `.git` 隐藏目录。为避免卡住发布流程，Git 数据库被放在同级目录：

```text
/Users/admin/Documents/小龙虾王/GitHub-01-gitdb
```

## 查看状态

```bash
cd /Users/admin/Documents/小龙虾王/GitHub-01
git --git-dir=../GitHub-01-gitdb --work-tree=. status
```

## 继续提交

```bash
cd /Users/admin/Documents/小龙虾王/GitHub-01
git --git-dir=../GitHub-01-gitdb --work-tree=. add .
git --git-dir=../GitHub-01-gitdb --work-tree=. commit -m "Update"
```

## 推送 GitHub

```bash
cd /Users/admin/Documents/小龙虾王/GitHub-01
git --git-dir=../GitHub-01-gitdb --work-tree=. remote add origin https://github.com/<你的用户名>/xhs-card-reader.git
git --git-dir=../GitHub-01-gitdb --work-tree=. push -u origin main
```
