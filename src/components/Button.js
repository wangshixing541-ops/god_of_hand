/**
 * 按钮组件
 * 可复用的按钮UI组件
 */

import { COLORS, FONTS, RADIUS, TOUCH_MIN_SIZE } from '../utils/Constants.js';
import { roundRect, isPointInRect } from '../utils/Utils.js';

class Button {
  constructor(options = {}) {
    this.x = options.x || 0;
    this.y = options.y || 0;
    this.width = options.width || 160;
    this.height = options.height || 44;
    this.text = options.text || 'Button';
    this.fontSize = options.fontSize || FONTS.BODY_SIZE_MEDIUM;
    this.bgColor = options.bgColor || COLORS.BTN_PRIMARY;
    this.textColor = options.textColor || COLORS.TEXT_WHITE;
    this.borderRadius = options.borderRadius || RADIUS.BUTTON;
    this.disabled = options.disabled || false;
    this.onClick = options.onClick || null;
    this.visible = options.visible !== false;
    this.pressed = false;
  }

  /**
   * 更新按钮
   * @param {number} deltaTime - 时间差
   */
  update(deltaTime) {
    // 按钮逻辑更新（如果需要）
  }

  /**
   * 渲染按钮
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    // 绘制按钮背景
    const bgColor = this.disabled ? COLORS.BTN_DISABLED :
                    this.pressed ? this.darkenColor(this.bgColor) : this.bgColor;

    ctx.fillStyle = bgColor;
    roundRect(ctx, this.x, this.y, this.width, this.height, this.borderRadius);
    ctx.fill();

    // 绘制按钮文字
    ctx.fillStyle = this.textColor;
    ctx.font = `${this.fontSize}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.text, this.x + this.width / 2, this.y + this.height / 2);

    ctx.restore();
  }

  /**
   * 处理触摸开始
   * @param {Object} touch - 触摸对象
   */
  onTouchStart(touch) {
    if (this.disabled || !this.visible) return false;

    if (this.hitTest(touch.x, touch.y)) {
      this.pressed = true;
      return true;
    }

    return false;
  }

  /**
   * 处理触摸结束
   * @param {Object} touch - 触摸对象
   */
  onTouchEnd(touch) {
    if (this.disabled || !this.visible) return false;

    if (this.pressed && this.hitTest(touch.x, touch.y)) {
      this.pressed = false;

      if (this.onClick) {
        this.onClick();
      }

      return true;
    }

    this.pressed = false;
    return false;
  }

  /**
   * 碰撞检测
   * @param {number} x - X坐标
   * @param {number} y - Y坐标
   * @returns {boolean} 是否命中
   */
  hitTest(x, y) {
    return isPointInRect(x, y, {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    });
  }

  /**
   * 使颜色变暗（按下效果）
   * @param {string} color - 颜色
   * @returns {string} 变暗后的颜色
   */
  darkenColor(color) {
    // 简单的变暗效果
    if (color.startsWith('#')) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);

      const darken = (c) => Math.max(0, Math.floor(c * 0.8));

      return `#${darken(r).toString(16).padStart(2, '0')}${darken(g).toString(16).padStart(2, '0')}${darken(b).toString(16).padStart(2, '0')}`;
    }

    return color;
  }

  /**
   * 设置位置
   * @param {number} x - X坐标
   * @param {number} y - Y坐标
   */
  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  /**
   * 设置文本
   * @param {string} text - 文本内容
   */
  setText(text) {
    this.text = text;
  }

  /**
   * 设置禁用状态
   * @param {boolean} disabled - 是否禁用
   */
  setDisabled(disabled) {
    this.disabled = disabled;
  }

  /**
   * 设置可见性
   * @param {boolean} visible - 是否可见
   */
  setVisible(visible) {
    this.visible = visible;
  }
}

export default Button;
