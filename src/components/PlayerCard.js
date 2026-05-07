/**
 * 球员卡片组件
 * 显示球员信息的卡片
 */

import { COLORS, FONTS, RADIUS } from '../utils/Constants.js';
import { roundRect, isPointInRect } from '../utils/Utils.js';
import { getRatingTier } from '../utils/Constants.js';

class PlayerCard {
  constructor(options = {}) {
    this.x = options.x || 0;
    this.y = options.y || 0;
    this.width = options.width || 80;
    this.height = options.height || 110;
    this.player = options.player || null;
    this.onClick = options.onClick || null;
    this.showDetails = options.showDetails !== false;
    this.visible = options.visible !== false;
    this.pressed = false;
  }

  /**
   * 设置球员
   * @param {Object} player - 球员对象
   */
  setPlayer(player) {
    this.player = player;
  }

  /**
   * 渲染球员卡片
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    if (this.player) {
      this.renderPlayerCard(ctx);
    } else {
      this.renderEmptyCard(ctx);
    }

    ctx.restore();
  }

  /**
   * 渲染球员卡片
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderPlayerCard(ctx) {
    const { player } = this;
    const tier = getRatingTier(player.rating);

    // 绘制卡片背景
    ctx.fillStyle = this.pressed ? COLORS.BG_CARD : '#2a2a2a';
    roundRect(ctx, this.x, this.y, this.width, this.height, RADIUS.CARD);
    ctx.fill();

    // 绘制边框（根据稀有度）
    ctx.strokeStyle = tier.color;
    ctx.lineWidth = 2;
    roundRect(ctx, this.x, this.y, this.width, this.height, RADIUS.CARD);
    ctx.stroke();

    // 绘制评分
    ctx.fillStyle = tier.color;
    ctx.font = `bold ${20}px ${FONTS.NUMBER}`;
    ctx.textAlign = 'center';
    ctx.fillText(player.rating, this.x + this.width / 2, this.y + 25);

    // 绘制位置
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${12}px ${FONTS.BODY}`;
    ctx.fillText(player.position, this.x + this.width / 2, this.y + 45);

    // 绘制球员名字（简化）
    ctx.font = `${10}px ${FONTS.BODY}`;
    const nameParts = player.name.split(' ');
    const displayName = nameParts[nameParts.length - 1]; // 只显示姓氏
    ctx.fillText(displayName, this.x + this.width / 2, this.y + this.height - 15);

    // 如果显示详情，绘制属性
    if (this.showDetails) {
      this.renderAttributes(ctx);
    }
  }

  /**
   * 渲染属性
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderAttributes(ctx) {
    const { player } = this;
    const attrs = player.attributes;

    // 简化显示：只显示3个主要属性
    const mainAttrs = [
      { label: 'PAC', value: attrs.PAC },
      { label: 'SHO', value: attrs.SHO },
      { label: 'PAS', value: attrs.PAS }
    ];

    ctx.font = `${8}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';

    mainAttrs.forEach((attr, index) => {
      const attrY = this.y + 60 + index * 12;
      ctx.fillStyle = COLORS.TEXT_GRAY;
      ctx.fillText(attr.label, this.x + 8, attrY);
      ctx.fillStyle = COLORS.TEXT_WHITE;
      ctx.fillText(attr.value, this.x + this.width - 20, attrY);
    });
  }

  /**
   * 渲染空卡片
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderEmptyCard(ctx) {
    // 绘制空卡片背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    roundRect(ctx, this.x, this.y, this.width, this.height, RADIUS.CARD);
    ctx.fill();

    // 绘制虚线边框
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    roundRect(ctx, this.x, this.y, this.width, this.height, RADIUS.CARD);
    ctx.stroke();
    ctx.setLineDash([]);

    // 绘制加号
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = `${30}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('+', this.x + this.width / 2, this.y + this.height / 2);
  }

  /**
   * 处理触摸开始
   * @param {Object} touch - 触摸对象
   */
  onTouchStart(touch) {
    if (!this.visible) return false;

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
    if (!this.visible) return false;

    if (this.pressed && this.hitTest(touch.x, touch.y)) {
      this.pressed = false;

      if (this.onClick) {
        this.onClick(this.player);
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
   * 设置位置
   * @param {number} x - X坐标
   * @param {number} y - Y坐标
   */
  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  /**
   * 设置可见性
   * @param {boolean} visible - 是否可见
   */
  setVisible(visible) {
    this.visible = visible;
  }
}

export default PlayerCard;
