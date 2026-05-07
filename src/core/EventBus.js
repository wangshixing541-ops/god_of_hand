/**
 * 事件总线
 * 用于组件间通信的发布-订阅模式实现
 */

class EventBus {
  constructor() {
    this.events = {}; // 事件监听器映射表
  }

  /**
   * 订阅事件
   * @param {string} eventName - 事件名称
   * @param {Function} callback - 回调函数
   * @param {Object} context - 上下文对象
   * @returns {Function} 取消订阅函数
   */
  on(eventName, callback, context = null) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }

    const listener = { callback, context };
    this.events[eventName].push(listener);

    // 返回取消订阅函数
    return () => this.off(eventName, callback);
  }

  /**
   * 订阅一次性事件
   * @param {string} eventName - 事件名称
   * @param {Function} callback - 回调函数
   * @param {Object} context - 上下文对象
   * @returns {Function} 取消订阅函数
   */
  once(eventName, callback, context = null) {
    const onceCallback = (...args) => {
      callback.apply(context, args);
      this.off(eventName, onceCallback);
    };

    return this.on(eventName, onceCallback, context);
  }

  /**
   * 取消订阅事件
   * @param {string} eventName - 事件名称
   * @param {Function} callback - 回调函数（可选，不传则取消该事件的所有监听）
   */
  off(eventName, callback = null) {
    if (!this.events[eventName]) return;

    if (callback === null) {
      // 取消该事件的所有监听
      delete this.events[eventName];
    } else {
      // 取消特定回调
      this.events[eventName] = this.events[eventName].filter(
        listener => listener.callback !== callback
      );

      // 如果没有监听器了，删除该事件
      if (this.events[eventName].length === 0) {
        delete this.events[eventName];
      }
    }
  }

  /**
   * 触发事件
   * @param {string} eventName - 事件名称
   * @param {...*} args - 传递给回调的参数
   */
  emit(eventName, ...args) {
    if (!this.events[eventName]) return;

    // 复制监听器数组，避免在回调中修改导致问题
    const listeners = [...this.events[eventName]];

    listeners.forEach(listener => {
      try {
        listener.callback.apply(listener.context, args);
      } catch (error) {
        console.error(`Error in event listener for "${eventName}":`, error);
      }
    });
  }

  /**
   * 清空所有事件监听
   */
  clear() {
    this.events = {};
  }

  /**
   * 获取事件监听器数量
   * @param {string} eventName - 事件名称（可选）
   * @returns {number} 监听器数量
   */
  listenerCount(eventName = null) {
    if (eventName) {
      return this.events[eventName] ? this.events[eventName].length : 0;
    }

    // 返回所有事件的监听器总数
    return Object.values(this.events).reduce(
      (count, listeners) => count + listeners.length,
      0
    );
  }

  /**
   * 获取所有事件名称
   * @returns {Array} 事件名称数组
   */
  eventNames() {
    return Object.keys(this.events);
  }
}

// 创建全局事件总线实例
const eventBus = new EventBus();

export default eventBus;
export { EventBus };
