/**
 * 弹窗组件
 * 用于显示各种弹窗对话框
 */

import { COLORS, FONTS, RADIUS, SCREEN } from '../utils/Constants.js';
import { roundRect, isPointInRect } from '../utils/Utils.js';
import Button from './Button.js';

class Modal {
  constructor(options = {}) {
    this.title = options.title || '提示';
    this.content = options.content || '';
    this.buttons = options.buttons || [{ text: '确定', onClick: null }];
    this.visible = false;
    this.onClose = options.onClose || null;
    this.buttonComponents = [];
    this.createButtons();
  }

  /**
   * 创建按钮
   */
  createButtons() {
    const modalWidth = SCREEN.WIDTH - 80;
    const modalX = 40;
    const buttonY = SCREEN.HEIGHT / 2 + 80;
    const buttonWidth = (modalWidth - 40) / this.buttons.length;
    const buttonSpacing = 20;

    this.buttons.forEach((btnConfig, index) => {
      const button = new Button({
        x: modalX + 20 + index * (buttonWidth + buttonSpacing),
        y: buttonY,
        width: buttonWidth,
        height: 44,
        text: btnConfig.text,
        bgColor: btnConfig.primary ? COLORS.BTN_PRIMARY : COLORS.BTN_SECONDARY,
        onClick: () => {
          if (btnConfig.onClick) {
            btnConfig.onClick();
          }
          this.hide();
        }
      });

      this.buttonComponents.push(button);
    });
  }

  /**
   * 显示弹窗
   */
  show() {
    this.visible = true;
  }

  /**
   * 隐藏弹窗
   */
  hide() {
    this.visible = false;
    if (this.onClose) {
      this.onClose();
    }
  }

  /**
   * 设置内容
   * @param {string} title - 标题
   * @param {string} content - 内容
   */
  setContent(title, content) {
    this.title = title;
    this.content = content;
  }

  /**
   * 渲染弹窗
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    // 绘制遮罩层
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 绘制弹窗背景
    const modalWidth = SCREEN.WIDTH - 80;
    const modalHeight = 240;
    const modalX = 40;
    const modalY = SCREEN.HEIGHT / 2 - modalHeight / 2;

    ctx.fillStyle = COLORS.BG_CARD;
    roundRect(ctx, modalX, modalY, modalWidth, modalHeight, RADIUS.CARD);
    ctx.fill();

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${20}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText(this.title, SCREEN.WIDTH / 2, modalY + 40);

    // 绘制内容
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';

    // 支持多行文本
    const lines = this.content.split('\n');
    lines.forEach((line, index) => {
      ctx.fillText(line, SCREEN.WIDTH / 2, modalY + 80 + index * 25);
    });

    // 绘制按钮
    this.buttonComponents.forEach(btn => btn.render(ctx));

    ctx.restore();
  }

  /**
   * 处理触摸开始
   * @param {Object} touch - 触摸对象
   */
  onTouchStart(touch) {
    if (!this.visible) return false;

    for (let btn of this.buttonComponents) {
      if (btn.onTouchStart(touch)) {
        return true;
      }
    }

    return false;
  }

  /**
   * 处理触摸结束
   * @param {Object} touch - 触摸对象
   */
  onTouchEnd(touch) {
    if (!this.visible) return false;

    for (let btn of this.buttonComponents) {
      if (btn.onTouchEnd(touch)) {
        return true;
      }
    }

    return false;
  }
}

export default Modal;
