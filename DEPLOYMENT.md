# 上帝之手 - 部署指南

## 📋 目录
1. [项目导入](#项目导入)
2. [运行预览](#运行预览)
3. [打包上传](#打包上传)
4. [资源配置](#资源配置)
5. [数值调整](#数值调整)
6. [常见问题](#常见问题)

---

## 🚀 项目导入

### 步骤 1: 安装抖音开发者工具
1. 访问 [抖音开放平台](https://developer.open-douyin.com/)
2. 下载并安装"抖音开发者工具"
3. 使用抖音账号登录

### 步骤 2: 导入项目
1. 打开抖音开发者工具
2. 点击"导入项目"
3. 选择项目目录：`god_of_hand`
4. 填写项目信息：
   - **AppID**: 使用 `testAppId`（测试）或填写真实 AppID
   - **项目名称**: 上帝之手
   - **项目类型**: 原生小游戏

### 步骤 3: 确认项目结构
确保以下文件和目录存在：
```
god_of_hand/
├── game.js              # 游戏入口
├── game.json            # 游戏配置
├── main.js              # 主游戏逻辑
├── project.config.json  # 项目配置
├── src/                 # 源代码
│   ├── core/           # 核心引擎
│   ├── scenes/         # 游戏场景
│   ├── components/     # UI组件
│   ├── managers/       # 管理器
│   ├── utils/          # 工具类
│   └── data/           # 数据配置
└── assets/             # 资源文件
```

---

## 👀 运行预览

### 开发者工具预览
1. 在开发者工具中点击"编译"按钮
2. 查看模拟器中的游戏画面
3. 使用鼠标模拟触摸操作

### 真机预览
1. 点击工具栏的"预览"按钮
2. 使用抖音 App 扫描二维码
3. 在手机上测试游戏

### 真机调试
1. 点击"真机调试"按钮
2. 扫码连接手机
3. 查看控制台日志和调试信息

---

## 📦 打包上传

### 步骤 1: 检查代码
- 确保没有 console.error 或警告
- 测试所有核心功能
- 检查不同屏幕尺寸的适配

### 步骤 2: 上传代码
1. 点击工具栏"上传"按钮
2. 填写版本信息：
   - **版本号**: 1.0.0
   - **项目备注**: 初始版本，包含核心玩法
3. 点击"上传"

### 步骤 3: 提交审核
1. 登录 [抖音开放平台](https://developer.open-douyin.com/)
2. 进入"小游戏管理"
3. 选择已上传的版本
4. 填写审核信息：
   - 游戏名称：上帝之手
   - 游戏类型：体育竞技
   - 游戏简介：足球经理模拟游戏
   - 游戏截图：至少3张
5. 提交审核

### 步骤 4: 发布上线
- 审核通过后，点击"发布"
- 游戏将在抖音平台上线

---

## 🎨 资源配置

### 图片资源替换

#### 球员头像
- **位置**: `assets/images/players/`
- **格式**: PNG, WebP
- **尺寸**: 建议 200x200 像素
- **命名**: `player_1.png`, `player_2.png`, ...

#### UI 图标
- **位置**: `assets/images/ui/`
- **格式**: PNG, WebP
- **尺寸**: 根据实际需求
- **包含**:
  - `icon_gold.png` - 金币图标
  - `icon_trophy.png` - 奖杯图标
  - `icon_kit.png` - 球衣图标

#### 背景图
- **位置**: `assets/images/backgrounds/`
- **格式**: JPG, WebP
- **尺寸**: 750x1624 像素（2倍图）
- **文件**:
  - `bg_home.jpg` - 主页背景
  - `bg_field.jpg` - 球场背景

### 音效资源

#### 背景音乐
- **位置**: `assets/sounds/bgm.mp3`
- **格式**: MP3
- **时长**: 循环播放，建议 1-2 分钟

#### 音效文件
- **位置**: `assets/sounds/`
- **格式**: MP3
- **文件**:
  - `click.mp3` - 点击音效
  - `win.mp3` - 胜利音效
  - `goal.mp3` - 进球音效

### 资源优化建议
1. **图片压缩**: 使用 TinyPNG 或 WebP 格式
2. **音频压缩**: 使用 64-128kbps 比特率
3. **总包体积**: 建议控制在 10MB 以内

---

## ⚙️ 数值调整

### 游戏平衡性配置
文件位置: `src/utils/Constants.js`

```javascript
export const GAME_CONFIG = {
  // 初始金币（新玩家起始金币）
  INITIAL_GOLD: 1500,

  // 初始战力
  INITIAL_POWER: 500,

  // 转会市场刷新时间（秒）
  MARKET_REFRESH_TIME: 300,  // 5分钟

  // 市场球员数量
  MARKET_PLAYER_COUNT: 6,

  // 赛季轮次
  SEASON_ROUNDS: 10,

  // 球队数量
  TEAMS_COUNT: 8,

  // 广告奖励金币
  AD_REWARD_GOLD: 100
};
```

### 球员数据配置
文件位置: `src/data/players.js`

- 修改球员评分: 调整 `rating` 字段 (60-99)
- 修改球员价格: 调整 `price` 字段
- 修改球员属性: 调整 `attributes` 对象
- 添加新球员: 使用 `createPlayer()` 函数

### 奖励配置
文件位置: `src/data/rewards.js`

```javascript
// 比赛胜利奖励
export const MATCH_WIN_REWARDS = {
  gold: { min: 200, max: 500 },
  exp: { min: 50, max: 100 },
  playerDropRate: 0.1  // 10%概率掉落球员
};

// 比赛平局奖励
export const MATCH_DRAW_REWARDS = {
  gold: { min: 100, max: 200 },
  exp: { min: 20, max: 50 },
  playerDropRate: 0.05
};

// 比赛失败奖励
export const MATCH_LOSS_REWARDS = {
  gold: { min: 50, max: 100 },
  exp: { min: 10, max: 30 },
  playerDropRate: 0.02
};
```

### 颜色主题配置
文件位置: `src/utils/Constants.js`

```javascript
export const COLORS = {
  PRIMARY_DARK: '#101410',
  PRIMARY_GOLD: '#C99F50',
  PRIMARY_CYAN: '#00EEFF',
  // ... 修改其他颜色
};
```

---

## ❓ 常见问题

### Q1: 游戏无法启动
**解决方案**:
1. 检查 `game.js` 是否正确导入 `main.js`
2. 查看控制台是否有错误信息
3. 确认所有依赖文件都已正确放置

### Q2: 触摸事件无响应
**解决方案**:
1. 检查 Canvas 是否正确创建
2. 确认触摸事件监听器已添加
3. 查看按钮的 `hitTest` 方法是否正确

### Q3: 数据无法保存
**解决方案**:
1. 检查 `tt.setStorageSync` 是否可用
2. 确认存储的数据大小未超过限制（10MB）
3. 查看 Storage.js 中的错误日志

### Q4: 画面显示异常
**解决方案**:
1. 检查屏幕适配代码
2. 确认 Canvas 尺寸设置正确
3. 测试不同分辨率的设备

### Q5: 性能卡顿
**解决方案**:
1. 减少每帧的绘制操作
2. 使用对象池复用对象
3. 优化图片资源大小
4. 减少复杂的计算

### Q6: 审核被拒
**常见原因**:
1. 游戏内容违规
2. 缺少必要的用户协议
3. 广告位设置不当
4. 游戏截图不符合要求

**解决方案**:
- 仔细阅读审核意见
- 按要求修改后重新提交
- 确保符合抖音小游戏规范

---

## 📞 技术支持

### 官方文档
- [抖音小游戏开发文档](https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/introduction)
- [抖音开放平台](https://developer.open-douyin.com/)

### 开发者社区
- 抖音开发者论坛
- 官方技术支持群

### 项目相关
- 项目版本: 1.0.0
- 最后更新: 2026-05-06
- 开发框架: 抖音小游戏原生

---

## 📝 更新日志

### v1.0.0 (2026-05-06)
- ✅ 完整核心玩法实现
- ✅ 主页、阵容、转会、比赛、个人中心场景
- ✅ 球员系统（100+ 球员数据）
- ✅ 比赛模拟系统
- ✅ 转会市场系统
- ✅ 本地存储系统
- ✅ UI 组件库
- ✅ 完整中文注释

### 待开发功能
- 🔲 赛季系统完整实现
- 🔲 成就系统
- 🔲 排行榜系统
- 🔲 多语言支持
- 🔲 音效和背景音乐
- 🔲 新手引导动画
- 🔲 球员交易系统
- 🔲 球队自定义

---

## 📄 许可证

Copyright © 2026 All Rights Reserved.

本项目仅供学习和参考使用。
