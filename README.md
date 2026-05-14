# CardIt · 文章卡片化

一键把网页文章拆解成 4-9 张小红书风格知识卡片，并导出为图片 ZIP 包。

这是一个 Chrome / Edge 浏览器扩展的发布仓库。当前仓库包含已经构建好的 `dist/` 安装包，可直接在浏览器中加载使用。

## 功能

- 自动提取当前文章页正文
- 调用 AI 生成封面、要点页和结尾页
- 支持小红书常用比例：3:4、1:1、4:5、9:16
- 支持多套卡片主题
- 一键导出 PNG 图片 ZIP
- 设置页可配置 Base URL、API Key、默认模型和备用模型

## 安装

### 从 GitHub Release 安装

1. 打开本仓库的 Releases 页面
2. 下载 `cardit-extension-v0.1.0.zip`
3. 解压 ZIP
4. 在 Chrome / Edge 地址栏打开 `chrome://extensions`
5. 打开“开发者模式”
6. 点击“加载已解压的扩展程序”
7. 选择解压后的 `dist` 文件夹

### 从仓库源码安装

1. 下载或克隆本仓库
2. 在 Chrome / Edge 地址栏打开 `chrome://extensions`
3. 打开“开发者模式”
4. 点击“加载已解压的扩展程序”
5. 选择本仓库里的 `dist` 文件夹

## 使用

1. 打开任意文章页面
2. 点击浏览器工具栏里的 CardIt 图标
3. 首次使用先进入设置页，填写 AI 服务配置
4. 回到文章页点击生成
5. 在预览页调整主题或尺寸
6. 点击“下载 ZIP”导出图片

## AI 配置

默认配置：

- Base URL: `https://openrouter.ai/api/v1`
- 默认模型: `anthropic/claude-opus-4.7-fast`
- 备用模型: `openai/gpt-5-image`、`xiaomi/mimo-v2.5`

API Key 仅保存在浏览器本地扩展存储中。扩展不会自带任何 API Key，也不会把使用数据上传到本项目服务器。

## 隐私

详见 [隐私说明](docs/privacy.md)。

## 发布

推送版本标签后，GitHub Actions 会自动把 `dist/` 打包成 Release 附件：

```bash
git tag v0.1.0
git push origin v0.1.0
```

## 许可

未声明开源许可证。未经作者许可，不得复制、修改、分发或商用。
