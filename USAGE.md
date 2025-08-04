# 使用说明

## 安装插件

### 方法1：开发模式测试
1. 在VSCode中打开插件项目目录 `vscode-extension-copy-root-relative-path`
2. 按 `F5` 键启动扩展开发主机
3. 这将打开一个新的VSCode窗口，插件已在其中激活

### 方法2：打包安装
1. 安装vsce工具：`npm install -g vsce`
2. 在插件目录中运行：`vsce package`
3. 这将生成一个 `.vsix` 文件
4. 在VSCode中使用 `Extensions: Install from VSIX...` 命令安装

## 使用方法

### 在文件资源管理器中使用
1. 在VSCode的文件资源管理器中右键点击任意文件
2. 在右键菜单中选择 "Copy Relative Path From Root"
3. 文件相对于工程根目录的路径将被复制到剪贴板

### 在编辑器中使用
1. 在VSCode编辑器中右键点击
2. 在右键菜单中选择 "Copy Relative Path From Root"
3. 当前文件相对于工程根目录的路径将被复制到剪贴板

### 通过命令面板使用
1. 按 `Ctrl+Shift+P` (Windows/Linux) 或 `Cmd+Shift+P` (Mac) 打开命令面板
2. 输入 "Copy Relative Path From Root"
3. 选择命令执行

## 工作原理

插件会自动检测工程根目录：
1. 首先查找包含 `workspace.code-workspace` 文件的目录
2. 如果找不到，则使用VSCode工作区的第一个文件夹
3. 计算文件相对于根目录的路径并复制到剪贴板

## 示例

当你右键点击文件时，插件会复制

## 故障排除

如果插件无法正常工作：
1. 确保插件已正确安装和激活
2. 检查VSCode开发者控制台是否有错误信息
3. 确保工程根目录包含 `workspace.code-workspace` 文件
4. 重启VSCode并重试