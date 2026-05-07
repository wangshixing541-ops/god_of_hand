# 上帝之手 - God of Hand ⚽

<div align="center">

**一款完整可运行的足球经理模拟抖音小游戏**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com)
[![Platform](https://img.shields.io/badge/platform-Douyin%20Mini%20Game-red.svg)](https://developer.open-douyin.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[功能特性](#功能特性) • [快速开始](#快速开始) • [项目结构](#项目结构) • [文档](#文档)

</div>

---

## 📖 项目简介

**上帝之手**是一款足球经理模拟类抖音小游戏，玩家通过组建球队、参加比赛、转会市场购买球员来提升战力，体验足球经理的乐趣。

### 🎯 核心玩法
- 🏆 **阵容管理**: 4-3-3 阵型，11 名首发球员
- 💰 **转会市场**: 购买球员提升战力
- ⚔️ **自动对战**: 基于战力的比赛模拟
- 📊 **数据统计**: 完整的个人数据追踪
- 🎁 **奖励系统**: 金币、经验、球员奖励

### 💡 技术栈
- **平台**: 抖音小游戏原生框架
- **语言**: JavaScript ES6+
- **渲染**: Canvas 2D
- **存储**: 本地持久化存储


---

## ✨ 功能特性

### 已实现功能 ✅

#### 🏠 主页系统
- 战力显示（实时计算）
- 球队徽章和名称
- 金币余额显示
- 开始比赛入口

#### ⚽ 阵容管理
- 4-3-3 阵型可视化
- 球员卡片展示（评分、位置、属性）
- 自动填充功能
- 拖拽替换球员

#### 💼 转会市场
- 6 名随机球员刷新
- 实时购买系统
- 5 分钟刷新冷却
- 100+ 球员数据库

#### 🎮 比赛系统
- 自动对战模拟
- 战力对比显示
- 实时战报
- 奖励结算（金币、经验）

#### 👤 个人中心
- 玩家数据统计
- 比赛记录
- 胜率计算
- 球队信息

#### 💾 数据系统
- 本地持久化存储
- 自动保存游戏进度
- 数据缓存优化

---

## 🚀 快速开始

### 环境要求
- 抖音开发者工具（最新版）
- 操作系统：Windows / macOS
- 浏览器：Chrome（用于调试）

### 安装步骤

1. **下载抖音开发者工具**
   ```
   访问: https://developer.open-douyin.com/
   下载并安装开发者工具
   ```

2. **导入项目**
   ```
   1. 打开抖音开发者工具
   2. 点击"导入项目"
   3. 选择 god_of_hand 目录
   4. AppID 填写: testAppId
   ```

3. **运行游戏**
   ```
   1. 点击"编译"按钮
   2. 在模拟器中查看效果
   3. 或点击"预览"在真机测试
   ```

### 第一次运行
1. 游戏自动初始化新玩家数据
2. 获得初始金币 1,500
3. 获得 11 名初始球员
4. 点击 "Start Match" 开始第一场比赛

---

## 📁 项目结构

```
god_of_hand/
├── game.js                 # 🎮 游戏入口文件
├── main.js                 # 🎯 主游戏逻辑
├── game.json              # ⚙️ 游戏配置
├── project.config.json    # 📝 项目配置
│
├── src/
│   ├── core/              # 🔧 核心引擎
│   │   ├── Engine.js      # 游戏引擎
│   │   ├── Scene.js       # 场景基类
│   │   └── EventBus.js    # 事件总线
│   │
│   ├── scenes/            # 🎬 游戏场景
│   │   ├── HomeScene.js   # 主页
│   │   ├── SquadScene.js  # 阵容管理
│   │   ├── TransferScene.js # 转会市场
│   │   ├── MatchScene.js  # 比赛
│   │   ├── ScheduleScene.js # 赛程
│   │   └── ProfileScene.js # 个人中心
│   │
│   ├── components/        # 🎨 UI组件
│   │   ├── Button.js      # 按钮
│   │   ├── PlayerCard.js  # 球员卡片
│   │   ├── Modal.js       # 弹窗
│   │   └── Notification.js # 通知
│   │
│   ├── managers/          # 📊 管理器
│   │   ├── DataManager.js # 数据管理
│   │   ├── PlayerManager.js # 球员管理
│   │   ├── MatchManager.js # 比赛管理
│   │   └── RewardManager.js # 奖励管理
│   │
│   ├── utils/             # 🛠️ 工具类
│   │   ├── Constants.js   # 常量配置
│   │   ├── Utils.js       # 工具函数
│   │   └── Storage.js     # 本地存储
│   │
│   └── data/              # 📦 数据配置
│       ├── players.js     # 球员数据（100+）
│       ├── formations.js  # 阵型配置
│       └── rewards.js     # 奖励配置
│
└── assets/                # 🎨 资源文件
    ├── images/            # 图片资源
    └── sounds/            # 音效资源
```

---

## 📚 文档

### 核心文档
- 📘 [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 完整项目说明
- 📗 [DEPLOYMENT.md](DEPLOYMENT.md) - 部署指南
- 📙 [README.md](README.md) - 本文档

### 代码文档
- 所有代码都有详细的中文注释
- 每个函数都有参数和返回值说明
- 关键逻辑都有注释解释

---

## ⚙️ 配置说明

### 游戏数值配置
编辑 `src/utils/Constants.js`:

```javascript
export const GAME_CONFIG = {
  INITIAL_GOLD: 1500,        // 初始金币
  MARKET_REFRESH_TIME: 300,  // 市场刷新时间（秒）
  MARKET_PLAYER_COUNT: 6,    // 市场球员数量
};
```

### 球员数据配置
编辑 `src/data/players.js`:
- 100+ 名球员数据
- 评分范围：60-99
- 5 个稀有度等级
- 10 个位置类型

### 奖励配置
编辑 `src/data/rewards.js`:
- 比赛奖励
- 排名奖励
- 广告奖励

---

## 🎮 游戏玩法

### 1️⃣ 组建球队
- 进入"阵容"页面
- 查看当前 11 名首发球员
- 使用"Autofill"自动填充空位

### 2️⃣ 购买球员
- 进入"转会"市场
- 浏览 6 名可购买球员
- 点击"Buy"购买心仪球员
- 等待 5 分钟刷新市场

### 3️⃣ 参加比赛
- 返回"主页"
- 点击"Start Match"
- 观看比赛模拟
- 获得奖励（金币、经验）

### 4️⃣ 提升战力
- 购买高评分球员
- 优化阵容配置
- 参加更多比赛
- 积累金币和经验

---

## 📊 游戏数据

### 球员系统
- **总数量**: 100+ 名球员
- **评分**: 60-99
- **稀有度**: 普通、优秀、稀有、史诗、传奇
- **位置**: GK, LB, CB, RB, LM, CM, RM, LW, ST, RW
- **属性**: 速度、射门、传球、盘带、防守、身体

### 经济系统
- **初始金币**: 1,500
- **球员价格**: 400-6,500
- **比赛奖励**: 50-500 金币/场
- **市场刷新**: 5 分钟冷却

### 比赛系统
- **胜率**: 基于战力差距计算
- **进球**: 0-5 球随机模拟
- **奖励**: 胜利 > 平局 > 失败

---

## 🔧 开发指南

### 添加新球员
```javascript
// src/data/players.js
createPlayer(
  101,                    // ID
  'Player Name',          // 名字
  POSITIONS.ST,          // 位置
  85,                    // 评分
  { PAC: 90, SHO: 88, PAS: 75, DRI: 82, DEF: 40, PHY: 78 },
  3500                   // 价格
)
```

### 修改游戏配置
```javascript
// src/utils/Constants.js
export const GAME_CONFIG = {
  INITIAL_GOLD: 2000,    // 修改初始金币
  // ... 其他配置
};
```

### 调整颜色主题
```javascript
// src/utils/Constants.js
export const COLORS = {
  PRIMARY_GOLD: '#FFD700',  // 修改主色调
  // ... 其他颜色
};
```

---

## 🐛 已知问题

### 当前版本限制
- ⚠️ 赛季系统未完整实现
- ⚠️ 音效系统未实现
- ⚠️ 新手引导未实现

### 待优化项
- 🔄 添加动画效果
- 🔄 优化比赛模拟
- 🔄 增强视觉效果

---

## 📈 版本历史

### v1.0.0 (2026-05-06)
- ✅ 完整核心玩法实现
- ✅ 6 个游戏场景
- ✅ 100+ 球员数据
- ✅ 完整数据持久化
- ✅ UI 组件库
- ✅ 详细中文注释

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 开发流程
1. Fork 本项目
2. 创建特性分支
3. 提交代码
4. 发起 Pull Request

---

## 📞 技术支持

### 官方资源
- [抖音小游戏开发文档](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/introduction)
- [抖音开放平台](https://developer.open-douyin.com/)

### 项目文档
- 查看 `PROJECT_SUMMARY.md` 了解完整功能
- 查看 `DEPLOYMENT.md` 了解部署流程
- 查看代码注释了解实现细节

---

## 📄 许可证

Copyright © 2026 All Rights Reserved.

本项目为完整可运行的抖音小游戏，包含：
- ✅ 完整的游戏逻辑
- ✅ 详细的代码注释
- ✅ 完善的项目文档
- ✅ 可直接上线的代码

---

<div align="center">

**Made with ❤️ for Douyin Mini Game**

⚽ 上帝之手 - God of Hand ⚽

</div>
```
god_of_hand/
├── game.js                 # 游戏入口文件
├── game.json              # 游戏配置文件
├── project.config.json    # 项目配置
├── icon.png               # 游戏图标
├── src/                   # 源代码目录
│   ├── core/             # 核心引擎
│   │   ├── Engine.js     # 游戏引擎
│   │   ├── Scene.js      # 场景管理
│   │   └── EventBus.js   # 事件总线
│   ├── scenes/           # 游戏场景
│   │   ├── HomeScene.js          # 主页场景
│   │   ├── SquadScene.js         # 阵容管理
│   │   ├── TransferScene.js      # 转会市场
│   │   ├── ScheduleScene.js      # 赛程表
│   │   ├── MatchScene.js         # 比赛场景
│   │   └── ProfileScene.js       # 个人中心
│   ├── components/       # UI组件
│   │   ├── Button.js     # 按钮组件
│   │   ├── PlayerCard.js # 球员卡片
│   │   ├── Modal.js      # 弹窗组件
│   │   └── Notification.js # 通知栏
│   ├── managers/         # 管理器
│   │   ├── DataManager.js    # 数据管理
│   │   ├── PlayerManager.js  # 球员管理
│   │   ├── MatchManager.js   # 比赛管理
│   │   └── RewardManager.js  # 奖励管理
│   ├── utils/            # 工具类
│   │   ├── Storage.js    # 本地存储
│   │   ├── Utils.js      # 通用工具
│   │   └── Constants.js  # 常量配置
│   └── data/             # 数据配置
│       ├── players.js    # 球员数据
│       ├── formations.js # 阵型配置
│       └── rewards.js    # 奖励配置
├── assets/               # 资源文件
│   ├── images/          # 图片资源
│   └── sounds/          # 音效资源
└── README.md            # 项目说明
```

## 快速开始

### 1. 导入项目
1. 打开抖音开发者工具
2. 选择"导入项目"
3. 选择本项目目录
4. 填写 AppID（测试可使用 testAppId）

### 2. 运行预览
1. 点击工具栏"预览"按钮
2. 扫码在抖音 App 中预览
3. 或点击"真机调试"进行调试

### 3. 打包上传
1. 点击"上传"按钮
2. 填写版本号和项目备注
3. 提交审核

## 资源配置说明

### 图片资源替换
- 球员头像：`assets/images/players/` 目录
- UI 图标：`assets/images/ui/` 目录
- 背景图：`assets/images/backgrounds/` 目录

### 数值配置修改
- 球员数据：`src/data/players.js`
- 奖励配置：`src/data/rewards.js`
- 游戏常量：`src/utils/Constants.js`

### 音效配置
- 背景音乐：`assets/sounds/bgm.mp3`
- 点击音效：`assets/sounds/click.mp3`
- 胜利音效：`assets/sounds/win.mp3`

## 核心功能

### 1. 主页系统
- 显示当前战力值
- 显示球队徽章和名称
- 开始比赛按钮
- 底部导航栏

### 2. 阵容管理
- 4-3-3 阵型展示
- 球员卡片显示（评分、位置、属性）
- 自动填充功能
- 球员替换功能

### 3. 转会市场
- 球员列表展示
- 筛选功能（位置、评分）
- 购买/竞价系统
- 刷新市场（倒计时）

### 4. 赛程系统
- 赛季赛程表
- 比赛结果记录
- 联赛积分榜
- 奖励等级展示

### 5. 比赛系统
- 自动对战
- 实时战报
- 战力对比
- 比赛结果结算

### 6. 个人中心
- 个人数据统计
- 球衣/奖杯库存
- 设置功能

## 抖音生态集成

### 登录系统
```javascript
tt.login({
  success: (res) => {
    // 获取用户信息
  }
});
```

### 激励视频广告
```javascript
tt.createRewardedVideoAd({
  adUnitId: 'your-ad-unit-id'
});
```

### 分享功能
```javascript
tt.shareAppMessage({
  title: '上帝之手',
  imageUrl: 'share.png'
});
```

## 性能优化

1. **资源压缩**：所有图片使用 WebP 格式，压缩至最小
2. **代码分割**：按场景懒加载，减少初始包体积
3. **对象池**：复用 UI 组件，减少创建销毁开销
4. **Canvas 优化**：离屏渲染、局部刷新
5. **内存管理**：及时释放不用的资源

## 注意事项

1. 确保所有资源文件路径正确
2. 测试不同屏幕尺寸的适配
3. 检查抖音审核规范，避免违规内容
4. 定期清理本地缓存，防止数据过大
5. 添加错误捕获和上报机制

## 版本历史

### v1.0.0 (2026-05-06)
- 初始版本发布
- 完整核心玩法实现
- UI 完全还原设计稿
- 适配抖音小游戏规范

## 技术支持

- 抖音小游戏开发文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/introduction
- 问题反馈：提交 Issue 到项目仓库

## 许可证

Copyright © 2026 All Rights Reserved.
