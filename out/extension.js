"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
const path = require("path");
function activate(context) {
    console.log('Copy Root Relative Path extension is now active!');
    const disposable = vscode.commands.registerCommand('copyRootRelativePath.copyPath', (uri) => {
        try {
            // 获取当前文件的URI，如果没有传入URI则使用当前活动编辑器的文件
            let targetUri;
            if (uri) {
                // 从右键菜单调用
                targetUri = uri;
            }
            else {
                // 从命令面板调用
                const activeEditor = vscode.window.activeTextEditor;
                if (!activeEditor) {
                    vscode.window.showErrorMessage('没有打开的文件');
                    return;
                }
                targetUri = activeEditor.document.uri;
            }
            // 获取工作区根目录
            const workspaceRoot = getWorkspaceRoot();
            if (!workspaceRoot) {
                vscode.window.showErrorMessage('无法找到工作区根目录');
                return;
            }
            // 计算相对于根目录的路径
            const relativePath = path.relative(workspaceRoot, targetUri.fsPath);
            // 复制到剪贴板
            vscode.env.clipboard.writeText(relativePath).then(() => {
                vscode.window.showInformationMessage(`已复制相对路径: ${relativePath}`);
            });
        }
        catch (error) {
            vscode.window.showErrorMessage(`复制路径失败: ${error}`);
        }
    });
    context.subscriptions.push(disposable);
}
exports.activate = activate;
function getWorkspaceRoot() {
    // 首先尝试获取工作区文件夹
    if (vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length > 0) {
        // 如果是多根工作区，查找包含workspace.code-workspace文件的根目录
        for (const folder of vscode.workspace.workspaceFolders) {
            const workspaceFilePath = path.join(folder.uri.fsPath, 'workspace.code-workspace');
            try {
                // 检查是否存在workspace.code-workspace文件
                const fs = require('fs');
                if (fs.existsSync(workspaceFilePath)) {
                    return folder.uri.fsPath;
                }
            }
            catch (error) {
                // 忽略错误，继续查找
            }
        }
        // 如果没有找到workspace.code-workspace文件，返回第一个工作区文件夹
        // 这通常是包含所有项目的根目录
        return vscode.workspace.workspaceFolders[0].uri.fsPath;
    }
    // 如果没有工作区文件夹，尝试使用当前打开文件的目录
    const activeEditor = vscode.window.activeTextEditor;
    if (activeEditor) {
        const currentFilePath = activeEditor.document.uri.fsPath;
        const currentDir = path.dirname(currentFilePath);
        // 向上查找包含workspace.code-workspace的目录
        let searchDir = currentDir;
        while (searchDir !== path.dirname(searchDir)) {
            const workspaceFilePath = path.join(searchDir, 'workspace.code-workspace');
            try {
                const fs = require('fs');
                if (fs.existsSync(workspaceFilePath)) {
                    return searchDir;
                }
            }
            catch (error) {
                // 忽略错误，继续向上查找
            }
            searchDir = path.dirname(searchDir);
        }
        // 如果没有找到workspace.code-workspace，返回当前目录
        return currentDir;
    }
    return undefined;
}
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map