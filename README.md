# Copy Root Relative Path

一个VSCode插件，用于复制文件相对于工程根目录的相对路径。

## 功能

- 在文件资源管理器中右键文件，选择"Copy Relative Path From Root"
- 在编辑器中右键，选择"Copy Relative Path From Root"
- 自动检测工程根目录（包含workspace.code-workspace文件的目录）
- 复制相对于根目录的路径到剪贴板

## 安装

1. 克隆或下载此项目
2. 在项目目录中运行 `npm install`
3. 运行 `npm run compile` 编译TypeScript
4. 在VSCode中按 `F5` 启动调试模式测试插件

## 使用方法

1. 在文件资源管理器中右键任意文件
2. 选择"Copy Relative Path From Root"
3. 路径将被复制到剪贴板

## 开发

```bash
# 安装依赖
npm install

# 编译
npm run compile

# 监听模式编译
npm run watch
```

## 许可证

MIT