/**
 * 场景基类
 * 所有游戏场景都继承自此类
 */

import eventBus from './EventBus.js';
import { SCREEN } from '../utils/Constants.js';

class Scene {
  constructor(name) {
    this.name = name;           // 场景名称
    this.active = false;        // 是否激活
    this.visible = true;        // 是否可见
    this.children = [];         // 子元素列表
    this.touchHandlers = [];    // 触摸事件处理器
  }

  /**
   * 初始化场景
   * 子类应重写此方法进行场景初始化
   */
  init() {
    console.log(`Scene ${this.name} initialized`);
  }

  /**
   * 进入场景
   * 场景被激活时调用
   */
  enter() {
    this.active = true;
    this.visible = true;
    console.log(`Entering scene: ${this.name}`);
  }

  /**
   * 退出场景
   * 场景被切换时调用
   */
  exit() {
    this.active = false;
    console.log(`Exiting scene: ${this.name}`);
  }

  /**
   * 更新场景
   * @param {number} deltaTime - 距离上一帧的时间（毫秒）
   */
  update(deltaTime) {
    if (!this.active) return;

    // 更新所有子元素
    this.children.forEach(child => {
      if (child.update && typeof child.update === 'function') {
        child.update(deltaTime);
      }
    });
  }

  /**
   * 渲染场景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    // 渲染所有子元素
    this.children.forEach(child => {
      if (child.render && typeof child.render === 'function') {
        child.render(ctx);
      }
    });
  }

  /**
   * 处理触摸开始事件
   * @param {Object} touch - 触摸对象 {x, y, id}
   */
  onTouchStart(touch) {
    if (!this.active) return;

    // 传递给所有触摸处理器
    this.touchHandlers.forEach(handler => {
      if (handler.onTouchStart) {
        handler.onTouchStart(touch);
      }
    });
  }

  /**
   * 处理触摸移动事件
   * @param {Object} touch - 触摸对象 {x, y, id}
   */
  onTouchMove(touch) {
    if (!this.active) return;

    this.touchHandlers.forEach(handler => {
      if (handler.onTouchMove) {
        handler.onTouchMove(touch);
      }
    });
  }

  /**
   * 处理触摸结束事件
   * @param {Object} touch - 触摸对象 {x, y, id}
   */
  onTouchEnd(touch) {
    if (!this.active) return;

    this.touchHandlers.forEach(handler => {
      if (handler.onTouchEnd) {
        handler.onTouchEnd(touch);
      }
    });
  }

  /**
   * 添加子元素
   * @param {Object} child - 子元素对象
   */
  addChild(child) {
    if (!this.children.includes(child)) {
      this.children.push(child);
    }
  }

  /**
   * 移除子元素
   * @param {Object} child - 子元素对象
   */
  removeChild(child) {
    const index = this.children.indexOf(child);
    if (index !== -1) {
      this.children.splice(index, 1);
    }
  }

  /**
   * 清空所有子元素
   */
  clearChildren() {
    this.children = [];
  }

  /**
   * 添加触摸处理器
   * @param {Object} handler - 触摸处理器对象
   */
  addTouchHandler(handler) {
    if (!this.touchHandlers.includes(handler)) {
      this.touchHandlers.push(handler);
    }
  }

  /**
   * 移除触摸处理器
   * @param {Object} handler - 触摸处理器对象
   */
  removeTouchHandler(handler) {
    const index = this.touchHandlers.indexOf(handler);
    if (index !== -1) {
      this.touchHandlers.splice(index, 1);
    }
  }

  /**
   * 清空所有触摸处理器
   */
  clearTouchHandlers() {
    this.touchHandlers = [];
  }

  /**
   * 销毁场景
   * 释放资源
   */
  destroy() {
    this.clearChildren();
    this.clearTouchHandlers();
    this.active = false;
    this.visible = false;
    console.log(`Scene ${this.name} destroyed`);
  }

  /**
   * 获取场景宽度
   * @returns {number} 宽度
   */
  getWidth() {
    return SCREEN.WIDTH;
  }

  /**
   * 获取场景高度
   * @returns {number} 高度
   */
  getHeight() {
    return SCREEN.HEIGHT;
  }

  /**
   * 发送事件
   * @param {string} eventName - 事件名称
   * @param {...*} args - 事件参数
   */
  emit(eventName, ...args) {
    eventBus.emit(eventName, ...args);
  }

  /**
   * 监听事件
   * @param {string} eventName - 事件名称
   * @param {Function} callback - 回调函数
   * @returns {Function} 取消监听函数
   */
  on(eventName, callback) {
    return eventBus.on(eventName, callback, this);
  }

  /**
   * 取消监听事件
   * @param {string} eventName - 事件名称
   * @param {Function} callback - 回调函数
   */
  off(eventName, callback) {
    eventBus.off(eventName, callback);
  }
}

export default Scene;
