/**
 * 通知栏组件
 * 显示游戏通知消息
 */

import { COLORS, FONTS, RADIUS, SCREEN, NOTIFICATION_TYPES } from '../utils/Constants.js';
import { roundRect } from '../utils/Utils.js';

class Notification {
  constructor() {
    this.messages = [];  // 消息队列
    this.maxMessages = 3;  // 最多显示3条消息
    this.messageHeight = 50;
    this.messagePadding = 10;
  }

  /**
   * 显示通知
   * @param {string} message - 消息内容
   * @param {string} type - 消息类型
   * @param {number} duration - 持续时间（毫秒）
   */
  show(message, type = NOTIFICATION_TYPES.INFO, duration = 2000) {
    const notification = {
      id: Date.now(),
      message,
      type,
      duration,
      startTime: Date.now(),
      alpha: 0,  // 透明度（用于淡入淡出）
      y: -this.messageHeight  // 初始Y位置（屏幕外）
    };

    this.messages.push(notification);

    // 限制消息数量
    if (this.messages.length > this.maxMessages) {
      this.messages.shift();
    }
  }

  /**
   * 更新通知
   * @param {number} deltaTime - 时间差
   */
  update(deltaTime) {
    const currentTime = Date.now();

    this.messages.forEach((msg, index) => {
      const elapsed = currentTime - msg.startTime;
      const fadeInDuration = 300;
      const fadeOutDuration = 300;

      // 淡入
      if (elapsed < fadeInDuration) {
        msg.alpha = elapsed / fadeInDuration;
      }
      // 显示
      else if (elapsed < msg.duration - fadeOutDuration) {
        msg.alpha = 1;
      }
      // 淡出
      else if (elapsed < msg.duration) {
        msg.alpha = 1 - (elapsed - (msg.duration - fadeOutDuration)) / fadeOutDuration;
      }
      // 移除
      else {
        msg.alpha = 0;
      }

      // 计算目标Y位置
      const targetY = 60 + index * (this.messageHeight + this.messagePadding);

      // 平滑移动
      msg.y += (targetY - msg.y) * 0.2;
    });

    // 移除已过期的消息
    this.messages = this.messages.filter(msg => msg.alpha > 0);
  }

  /**
   * 渲染通知
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    ctx.save();

    this.messages.forEach(msg => {
      this.renderMessage(ctx, msg);
    });

    ctx.restore();
  }

  /**
   * 渲染单条消息
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   * @param {Object} msg - 消息对象
   */
  renderMessage(ctx, msg) {
    const width = SCREEN.WIDTH - 40;
    const height = this.messageHeight;
    const x = 20;
    const y = msg.y;

    ctx.globalAlpha = msg.alpha;

    // 根据类型选择背景色
    let bgColor;
    switch (msg.type) {
      case NOTIFICATION_TYPES.SUCCESS:
        bgColor = COLORS.SUCCESS;
        break;
      case NOTIFICATION_TYPES.ERROR:
        bgColor = COLORS.ERROR;
        break;
      case NOTIFICATION_TYPES.WARNING:
        bgColor = COLORS.WARNING;
        break;
      case NOTIFICATION_TYPES.INFO:
      default:
        bgColor = COLORS.INFO;
        break;
    }

    // 绘制背景
    ctx.fillStyle = bgColor;
    roundRect(ctx, x, y, width, height, RADIUS.CARD);
    ctx.fill();

    // 绘制文字
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${FONTS.BODY_SIZE_MEDIUM}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(msg.message, x + width / 2, y + height / 2);

    ctx.globalAlpha = 1;
  }

  /**
   * 清空所有通知
   */
  clear() {
    this.messages = [];
  }
}

export default Notification;
