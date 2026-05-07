/**
 * 游戏主入口文件
 * 初始化游戏引擎和所有系统
 */

import engine from './src/core/Engine.js';
import eventBus from './src/core/EventBus.js';
import dataManager from './src/managers/DataManager.js';
import playerManager from './src/managers/PlayerManager.js';
import matchManager from './src/managers/MatchManager.js';
import rewardManager from './src/managers/RewardManager.js';
import Notification from './src/components/Notification.js';
import { SCENES, EVENTS } from './src/utils/Constants.js';

// 导入所有场景
import LoginScene from './src/scenes/LoginScene.js';
import ServerSelectScene from './src/scenes/ServerSelectScene.js';
import TeamNameScene from './src/scenes/TeamNameScene.js';
import AnnouncementScene from './src/scenes/AnnouncementScene.js';
import MainHomeScene from './src/scenes/MainHomeScene.js';
import HomeScene from './src/scenes/HomeScene.js';
import SquadScene from './src/scenes/SquadScene.js';
import NewSquadScene from './src/scenes/NewSquadScene.js';
import TransferScene from './src/scenes/TransferScene.js';
import ScheduleScene from './src/scenes/ScheduleScene.js';
import MatchScene from './src/scenes/MatchScene.js';
import ProfileScene from './src/scenes/ProfileScene.js';

/**
 * 游戏主类
 */
class Game {
  constructor() {
    this.initialized = false;
    this.notification = null;
  }

  /**
   * 初始化游戏
   */
  init() {
    console.log('=== 上帝之手 - 游戏初始化开始 ===');

    try {
      // 1. 初始化游戏引擎
      console.log('1. 初始化游戏引擎...');
      engine.init();

      // 2. 初始化数据管理器
      console.log('2. 初始化数据管理器...');
      dataManager.init();

      // 3. 初始化其他管理器
      console.log('3. 初始化游戏管理器...');
      playerManager.init();
      matchManager.init();
      rewardManager.init();

      // 4. 创建通知组件
      console.log('4. 创建通知系统...');
      this.notification = new Notification();

      // 5. 注册所有场景
      console.log('5. 注册游戏场景...');
      this.registerScenes();

      // 6. 设置事件监听
      console.log('6. 设置事件监听...');
      this.setupEventListeners();

      // 7. 启动游戏循环
      console.log('7. 启动游戏循环...');
      engine.start();

      // 8. 进入登录场景
      console.log('8. 进入登录场景...');
      engine.changeScene('login');

      this.initialized = true;
      console.log('=== 游戏初始化完成 ===');

      // 显示欢迎消息
      this.showWelcomeMessage();

    } catch (error) {
      console.error('游戏初始化失败:', error);
      this.showError('游戏初始化失败，请重启游戏');
    }
  }

  /**
   * 注册所有场景
   */
  registerScenes() {
    const scenes = [
      { name: 'login', scene: new LoginScene() },
      { name: 'server_select', scene: new ServerSelectScene() },
      { name: 'team_name', scene: new TeamNameScene() },
      { name: 'announcement', scene: new AnnouncementScene() },
      { name: 'main_home', scene: new MainHomeScene() },
      { name: SCENES.HOME, scene: new HomeScene() },
      { name: SCENES.SQUAD, scene: new SquadScene() },
      { name: 'new_squad', scene: new NewSquadScene() },
      { name: SCENES.TRANSFER, scene: new TransferScene() },
      { name: SCENES.SCHEDULE, scene: new ScheduleScene() },
      { name: SCENES.MATCH, scene: new MatchScene() },
      { name: SCENES.PROFILE, scene: new ProfileScene() }
    ];

    scenes.forEach(({ name, scene }) => {
      engine.registerScene(name, scene);
      console.log(`  - 场景已注册: ${name}`);
    });
  }

  /**
   * 设置事件监听
   */
  setupEventListeners() {
    // 监听通知事件
    eventBus.on(EVENTS.NOTIFICATION, (data) => {
      if (this.notification) {
        this.notification.show(data.message, data.type);
      }
    });

    // 监听金币变化
    eventBus.on(EVENTS.GOLD_CHANGED, (amount) => {
      console.log(`金币变化: ${amount > 0 ? '+' : ''}${amount}`);
    });

    // 监听战力变化
    eventBus.on(EVENTS.POWER_CHANGED, (power) => {
      console.log(`战力更新: ${power}`);
    });

    // 添加通知组件到引擎更新循环
    const originalUpdate = engine.update.bind(engine);
    engine.update = (deltaTime) => {
      originalUpdate(deltaTime);
      if (this.notification) {
        this.notification.update(deltaTime);
      }
    };

    // 添加通知组件到引擎渲染循环
    const originalRender = engine.render.bind(engine);
    engine.render = () => {
      originalRender();
      if (this.notification) {
        const ctx = engine.getContext();
        this.notification.render(ctx);
      }
    };
  }

  /**
   * 显示欢迎消息
   */
  showWelcomeMessage() {
    const userData = dataManager.getUserData();
    const gameData = dataManager.getGameData();

    setTimeout(() => {
      eventBus.emit(EVENTS.NOTIFICATION, {
        message: `欢迎回来，${userData.nickname}！`,
        type: 'success'
      });
    }, 500);

    // 如果是新玩家，显示新手提示
    const tutorial = dataManager.getTutorial();
    if (!tutorial.completed) {
      setTimeout(() => {
        eventBus.emit(EVENTS.NOTIFICATION, {
          message: '点击 Start Match 开始你的第一场比赛！',
          type: 'info'
        });
      }, 2000);
    }
  }

  /**
   * 显示错误消息
   * @param {string} message - 错误消息
   */
  showError(message) {
    if (typeof tt !== 'undefined' && tt.showModal) {
      tt.showModal({
        title: '错误',
        content: message,
        showCancel: false
      });
    } else {
      alert(message);
    }
  }

  /**
   * 销毁游戏
   */
  destroy() {
    console.log('销毁游戏...');
    engine.destroy();
    eventBus.clear();
    this.initialized = false;
  }
}

// 创建游戏实例
const game = new Game();

// 游戏启动
console.log('上帝之手 - God of Hand');
console.log('Version: 1.0.0');
console.log('Platform: Douyin Mini Game');
console.log('');

// 初始化游戏
game.init();

// 导出游戏实例（用于调试）
if (typeof window !== 'undefined') {
  window.game = game;
}

export default game;
