/**
 * 游戏引擎核心
 * 负责场景管理、渲染循环、输入处理等核心功能
 */

import { updateScreenSize, SCREEN } from '../utils/Constants.js';
import eventBus from './EventBus.js';

class Engine {
  constructor() {
    this.canvas = null;           // Canvas对象
    this.ctx = null;              // Canvas上下文
    this.scenes = new Map();      // 场景映射表
    this.currentScene = null;     // 当前场景
    this.running = false;         // 是否运行中
    this.lastTime = 0;            // 上一帧时间
    this.fps = 60;                // 目标帧率
    this.frameTime = 1000 / 60;   // 每帧时间
    this.touches = new Map();     // 触摸点映射表
  }

  /**
   * 初始化引擎
   */
  init() {
    console.log('Initializing game engine...');

    // 获取系统信息
    const systemInfo = tt.getSystemInfoSync();
    console.log('System info:', systemInfo);

    // 创建Canvas
    this.canvas = tt.createCanvas();
    this.ctx = this.canvas.getContext('2d');

    // 设置Canvas尺寸
    this.canvas.width = systemInfo.windowWidth;
    this.canvas.height = systemInfo.windowHeight;

    // 更新屏幕尺寸常量
    updateScreenSize(systemInfo.windowWidth, systemInfo.windowHeight);

    console.log(`Canvas size: ${SCREEN.WIDTH} x ${SCREEN.HEIGHT}`);

    // 初始化触摸事件
    this.initTouchEvents();

    // 监听场景切换事件
    eventBus.on('scene_change', this.changeScene.bind(this));

    console.log('Game engine initialized');
  }

  /**
   * 初始化触摸事件
   */
  initTouchEvents() {
    // 触摸开始
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const touches = e.touches || [e];

      for (let i = 0; i < touches.length; i++) {
        const touch = touches[i];
        const touchData = {
          id: touch.identifier || 0,
          x: touch.clientX || touch.x,
          y: touch.clientY || touch.y
        };

        this.touches.set(touchData.id, touchData);

        if (this.currentScene) {
          this.currentScene.onTouchStart(touchData);
        }
      }
    });

    // 触摸移动
    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touches = e.touches || [e];

      for (let i = 0; i < touches.length; i++) {
        const touch = touches[i];
        const touchData = {
          id: touch.identifier || 0,
          x: touch.clientX || touch.x,
          y: touch.clientY || touch.y
        };

        this.touches.set(touchData.id, touchData);

        if (this.currentScene) {
          this.currentScene.onTouchMove(touchData);
        }
      }
    });

    // 触摸结束
    this.canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      const touches = e.changedTouches || [e];

      for (let i = 0; i < touches.length; i++) {
        const touch = touches[i];
        const touchData = {
          id: touch.identifier || 0,
          x: touch.clientX || touch.x,
          y: touch.clientY || touch.y
        };

        if (this.currentScene) {
          this.currentScene.onTouchEnd(touchData);
        }

        this.touches.delete(touchData.id);
      }
    });

    // 触摸取消
    this.canvas.addEventListener('touchcancel', (e) => {
      e.preventDefault();
      const touches = e.changedTouches || [e];

      for (let i = 0; i < touches.length; i++) {
        const touch = touches[i];
        const id = touch.identifier || 0;
        this.touches.delete(id);
      }
    });
  }

  /**
   * 注册场景
   * @param {string} name - 场景名称
   * @param {Scene} scene - 场景对象
   */
  registerScene(name, scene) {
    this.scenes.set(name, scene);
    scene.init();
    console.log(`Scene registered: ${name}`);
  }

  /**
   * 切换场景
   * @param {string} name - 场景名称
   */
  changeScene(name) {
    if (!this.scenes.has(name)) {
      console.error(`Scene not found: ${name}`);
      return;
    }

    // 退出当前场景
    if (this.currentScene) {
      this.currentScene.exit();
    }

    // 进入新场景
    this.currentScene = this.scenes.get(name);
    this.currentScene.enter();

    console.log(`Scene changed to: ${name}`);
  }

  /**
   * 启动游戏循环
   */
  start() {
    if (this.running) return;

    this.running = true;
    this.lastTime = Date.now();

    console.log('Game loop started');

    // 启动渲染循环
    this.loop();
  }

  /**
   * 停止游戏循环
   */
  stop() {
    this.running = false;
    console.log('Game loop stopped');
  }

  /**
   * 游戏主循环
   */
  loop() {
    if (!this.running) return;

    // 计算时间差
    const currentTime = Date.now();
    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;

    // 更新
    this.update(deltaTime);

    // 渲染
    this.render();

    // 请求下一帧
    requestAnimationFrame(() => this.loop());
  }

  /**
   * 更新游戏逻辑
   * @param {number} deltaTime - 距离上一帧的时间（毫秒）
   */
  update(deltaTime) {
    if (this.currentScene) {
      this.currentScene.update(deltaTime);
    }
  }

  /**
   * 渲染游戏画面
   */
  render() {
    // 清空画布
    this.ctx.clearRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 渲染当前场景
    if (this.currentScene) {
      this.currentScene.render(this.ctx);
    }
  }

  /**
   * 获取Canvas对象
   * @returns {Canvas} Canvas对象
   */
  getCanvas() {
    return this.canvas;
  }

  /**
   * 获取Canvas上下文
   * @returns {CanvasRenderingContext2D} Canvas上下文
   */
  getContext() {
    return this.ctx;
  }

  /**
   * 获取当前场景
   * @returns {Scene} 当前场景
   */
  getCurrentScene() {
    return this.currentScene;
  }

  /**
   * 获取场景
   * @param {string} name - 场景名称
   * @returns {Scene} 场景对象
   */
  getScene(name) {
    return this.scenes.get(name);
  }

  /**
   * 销毁引擎
   */
  destroy() {
    this.stop();

    // 销毁所有场景
    this.scenes.forEach(scene => {
      scene.destroy();
    });

    this.scenes.clear();
    this.currentScene = null;
    this.touches.clear();

    console.log('Game engine destroyed');
  }
}

// 创建全局引擎实例
const engine = new Engine();

export default engine;
export { Engine };
