# 插件测试步骤

## 测试准备
1. 确保插件已编译：`npm run compile`
2. 在VSCode中打开插件项目目录
3. 按 `F5` 启动扩展开发主机

## 测试用例

### 测试1：文件资源管理器右键菜单
1. 在新打开的VSCode窗口中，打开你的工程目录（包含workspace.code-workspace的目录）
2. 在文件资源管理器中右键点击任意文件
3. 查看是否出现 "Copy Relative Path From Root" 选项
4. 点击该选项
5. 检查剪贴板内容是否为相对于根目录的路径

### 测试2：编辑器右键菜单
1. 在编辑器中打开一个文件
2. 在编辑器中右键点击
3. 查看是否出现 "Copy Relative Path From Root" 选项
4. 点击该选项
5. 检查剪贴板内容是否正确

### 测试3：命令面板
1. 按 `Ctrl+Shift+P` (Windows/Linux) 或 `Cmd+Shift+P` (Mac)
2. 输入 "Copy Relative Path From Root"
3. 选择命令执行
4. 检查剪贴板内容是否正确

### 测试4：不同文件类型
测试以下文件类型：
- `.dart` 文件
- `.java` 文件
- `.vue` 文件
- `.md` 文件
- `.json` 文件

### 测试5：不同目录深度
测试不同深度的文件：
- 根目录文件
- 一级子目录文件
- 多级嵌套目录文件

## 预期结果
- 右键菜单中应该出现 "Copy Relative Path From Root" 选项
- 点击后应该显示成功消息
- 剪贴板应该包含正确的相对路径
- 路径应该相对于包含 workspace.code-workspace 的根目录

## 调试信息
如果遇到问题，检查：
1. VSCode开发者控制台 (`Help > Toggle Developer Tools`)
2. 插件是否正确激活
3. 工程根目录是否正确识别