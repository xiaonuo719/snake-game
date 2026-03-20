# 🐍 贪食蛇游戏

一个使用 HTML5 Canvas 开发的经典贪食蛇游戏，支持桌面和移动端。

![游戏截图](https://img.shields.io/badge/游戏-贪食蛇-brightgreen)
![技术栈](https://img.shields.io/badge/技术-HTML5%2FCSS3%2FJS-blue)

## 🎮 游戏特性

- 🎨 **精美UI** - 渐变背景、毛玻璃效果、流畅动画
- 📱 **响应式设计** - 支持桌面端和移动端
- 🏆 **最高分记录** - 使用 localStorage 保存最高分
- ⚡ **动态难度** - 随着分数增加，游戏速度加快
- 👀 **可爱蛇头** - 蛇头会根据移动方向显示眼睛
- 🎯 **触摸控制** - 支持滑动手势和虚拟按钮

## 🎯 玩法说明

### 桌面端
- 使用 **方向键** (↑↓←→) 或 **WASD** 控制蛇的移动方向
- 吃掉红色苹果增长身体并获得分数
- 撞墙或撞到自己身体游戏结束
- 点击按钮重新开始

### 移动端
- 使用屏幕上的 **虚拟方向按钮**
- 或在游戏区域 **滑动手指** 控制方向

## 🚀 快速开始

### 本地运行

1. 克隆仓库
```bash
git clone https://github.com/xiaonuo719/snake-game.git
cd snake-game
```

2. 直接打开
```bash
# 在浏览器中打开 index.html
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### 在线体验

直接双击 `index.html` 文件或使用任意 HTTP 服务器：

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js
npx serve

# 使用 PHP
php -S localhost:8000
```

然后在浏览器访问 `http://localhost:8000`

## 📁 项目结构

```
snake-game/
├── index.html    # 游戏主页面
├── game.js       # 游戏逻辑代码
└── README.md     # 项目说明文档
```

## 🛠️ 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计（渐变、动画、毛玻璃）
- **JavaScript (ES6+)** - 游戏逻辑
- **Canvas API** - 游戏渲染
- **LocalStorage** - 数据持久化

## 📝 游戏规则

1. 蛇初始长度为3节
2. 每吃一个苹果得10分
3. 每得50分，游戏速度小幅提升
4. 撞墙或撞到自己游戏结束
5. 自动记录并保存最高分

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**享受游戏吧！🎮**
