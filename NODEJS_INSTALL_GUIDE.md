# Node.js 安装指南

## 当前状态
系统检测到 SSL 连接问题，无法自动下载安装脚本。请按照以下步骤手动安装。

## 推荐方案：使用 nvm 安装（推荐）

### 步骤 1：安装 nvm

在终端中运行以下命令：

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```

如果遇到 SSL 错误，可以尝试：
- 检查网络代理设置
- 使用 VPN 或更换网络
- 或使用方案二（直接安装 Node.js）

### 步骤 2：重新加载 shell 配置

```bash
source ~/.zshrc
```

### 步骤 3：安装 Node.js v22.17.0

```bash
nvm install 22.17.0
nvm use 22.17.0
nvm alias default 22.17.0
```

### 步骤 4：验证安装

```bash
node --version
npm --version
```

应该显示：
- node: v22.17.0
- npm: 对应版本号

---

## 备选方案：直接安装 Node.js

### 方法 1：从官网下载安装包

1. 访问：https://nodejs.org/
2. 下载 macOS 安装包（选择 v22.17.0 或最新 LTS 版本）
3. 运行下载的 `.pkg` 文件
4. 按照安装向导完成安装

### 方法 2：使用 Homebrew（如果已安装）

```bash
brew install node@22
```

---

## 安装后验证

运行以下命令确认安装成功：

```bash
node --version    # 应该显示 v22.17.0
npm --version     # 应该显示 npm 版本号
which node        # 显示 node 的安装路径
```

---

## 项目依赖安装

安装完 Node.js 后，在项目目录运行：

```bash
cd /Users/ln/Downloads/v0-business-plan-design-main
npm install
# 或
pnpm install
```

---

## 故障排除

### SSL 连接错误
如果遇到 SSL 错误，可以：
1. 检查系统代理设置
2. 更新系统证书
3. 使用 VPN 或更换网络环境
4. 使用官方安装包（方案二）

### 命令未找到
安装后如果提示 `command not found`：
1. 重新打开终端窗口
2. 或运行 `source ~/.zshrc` 重新加载配置


