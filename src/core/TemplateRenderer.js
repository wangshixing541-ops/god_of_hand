/**
 * 模板渲染器
 * 将模板数据渲染到 Canvas 上
 */

import { SCREEN } from '../utils/Constants.js';
import { roundRect } from '../utils/Utils.js';

class TemplateRenderer {
  constructor() {
    this.rpxRatio = SCREEN.WIDTH / 750; // rpx 转换比例
  }

  /**
   * 转换 rpx 到 px
   * @param {number} rpx - rpx 值
   * @returns {number} px 值
   */
  rpx(rpx) {
    return rpx * this.rpxRatio;
  }

  /**
   * 渲染登录场景模板
   * @param {CanvasRenderingContext2D} ctx - Canvas 上下文
   * @param {Object} data - 模板数据
   */
  renderLoginScene(ctx, data) {
    ctx.save();

    // 渲染背景
    this.renderBackground(ctx);

    // 渲染版本号
    this.renderVersion(ctx);

    // 渲染标题
    this.renderTitle(ctx);

    // 渲染球员区域
    this.renderPlayerArea(ctx);

    // 渲染年龄提示
    this.renderAgeWarning(ctx);

    // 渲染服务器卡片
    this.renderServerCard(ctx, data.currentServer);

    // 渲染按钮区域
    this.renderButtonArea(ctx);

    // 渲染右上角按钮
    this.renderTopButtons(ctx, data.soundEnabled);

    // 渲染版权信息
    this.renderCopyright(ctx);

    ctx.restore();
  }

  /**
   * 渲染背景
   */
  renderBackground(ctx) {
    // 渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN.HEIGHT);
    gradient.addColorStop(0, '#1a0a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 六边形图案
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const hexSize = 30;
    const hexWidth = 60;
    const hexHeight = 52;

    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 6; j++) {
        const x = i * hexWidth + (j % 2) * 30;
        const y = j * hexHeight;
        this.drawHexagon(ctx, x, y, hexSize);
      }
    }
  }

  /**
   * 绘制六边形
   */
  drawHexagon(ctx, x, y, size) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      const hx = x + size * Math.cos(angle);
      const hy = y + size * Math.sin(angle);
      if (i === 0) {
        ctx.moveTo(hx, hy);
      } else {
        ctx.lineTo(hx, hy);
      }
    }
    ctx.closePath();
    ctx.stroke();
  }

  /**
   * 渲染版本号
   */
  renderVersion(ctx) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = `${this.rpx(24)}px Arial`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('当前版本:13843(B0.1.9)/13819', this.rpx(20), this.rpx(20));
  }

  /**
   * 渲染标题
   */
  renderTitle(ctx) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const titleY = this.rpx(120) + this.rpx(96) / 2;

    // 红色发光效果
    ctx.shadowColor = '#FF0000';
    ctx.shadowBlur = this.rpx(30);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${this.rpx(96)}px Arial Black, Arial`;
    ctx.fillText('足球低低手', SCREEN.WIDTH / 2, titleY);

    ctx.shadowBlur = 0;
  }

  /**
   * 渲染球员区域
   */
  renderPlayerArea(ctx) {
    const width = SCREEN.WIDTH * 0.9;
    const height = this.rpx(400);
    const x = (SCREEN.WIDTH - width) / 2;
    const y = this.rpx(120 + 96 + 40);

    // 背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = this.rpx(2);
    roundRect(ctx, x, y, width, height, this.rpx(20));
    ctx.fill();
    ctx.stroke();

    // 占位文字
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = `${this.rpx(32)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('[球员图片区域]', SCREEN.WIDTH / 2, y + height / 2);
  }

  /**
   * 渲染年龄提示
   */
  renderAgeWarning(ctx) {
    const width = this.rpx(120);
    const height = this.rpx(160);
    const x = SCREEN.WIDTH - this.rpx(20) - width;
    const y = this.rpx(200);

    // 背景
    ctx.fillStyle = '#FFA500';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = this.rpx(12);
    ctx.shadowOffsetY = this.rpx(4);
    roundRect(ctx, x, y, width, height, this.rpx(16));
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // 16+ 文字
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${this.rpx(48)}px Arial Black, Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('16+', x + width / 2, y + height / 2 - this.rpx(15));

    // 适龄提示
    ctx.font = `${this.rpx(20)}px Arial`;
    ctx.fillText('适龄提示', x + width / 2, y + height / 2 + this.rpx(20));
  }

  /**
   * 渲染服务器卡片
   */
  renderServerCard(ctx, currentServer) {
    const x = this.rpx(30);
    const y = SCREEN.HEIGHT - this.rpx(300);
    const width = SCREEN.WIDTH - this.rpx(60);
    const height = this.rpx(140);

    // 背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.strokeStyle = '#00FFFF';
    ctx.lineWidth = this.rpx(4);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = this.rpx(24);
    ctx.shadowOffsetY = this.rpx(8);
    roundRect(ctx, x, y, width, height, this.rpx(16));
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // 状态点
    ctx.fillStyle = '#FF0000';
    ctx.beginPath();
    ctx.arc(x + this.rpx(30), y + height / 2, this.rpx(8), 0, Math.PI * 2);
    ctx.fill();

    // 服务器标签
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `${this.rpx(32)}px Arial`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('当前服务器', x + this.rpx(50), y + height / 2);

    // 服务器名称
    ctx.font = `bold ${this.rpx(40)}px Arial Black, Arial`;
    ctx.fillText(currentServer.name, x + this.rpx(50) + this.rpx(130), y + height / 2);
  }

  /**
   * 渲染按钮区域
   */
  renderButtonArea(ctx) {
    const y = SCREEN.HEIGHT - this.rpx(200);

    // 选服按钮
    const btnSecondaryWidth = this.rpx(280);
    const btnSecondaryHeight = this.rpx(100);
    const btnSecondaryX = SCREEN.WIDTH / 2 - this.rpx(20) - btnSecondaryWidth;

    this.renderButton(ctx, btnSecondaryX, y, btnSecondaryWidth, btnSecondaryHeight, '选服', false);

    // 开始比赛按钮
    const btnPrimaryWidth = this.rpx(480);
    const btnPrimaryHeight = this.rpx(120);
    const btnPrimaryX = SCREEN.WIDTH / 2 + this.rpx(20);

    this.renderButton(ctx, btnPrimaryX, y, btnPrimaryWidth, btnPrimaryHeight, '开始比赛', true);
  }

  /**
   * 渲染按钮
   */
  renderButton(ctx, x, y, width, height, text, isPrimary) {
    // 背景渐变
    const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
    if (isPrimary) {
      gradient.addColorStop(0, '#FFD700');
      gradient.addColorStop(1, '#FFA500');
      ctx.fillStyle = gradient;
      ctx.shadowColor = 'rgba(255, 215, 0, 0.4)';
    } else {
      gradient.addColorStop(0, '#666666');
      gradient.addColorStop(1, '#999999');
      ctx.fillStyle = gradient;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    }

    ctx.shadowBlur = this.rpx(isPrimary ? 24 : 18);
    ctx.shadowOffsetY = this.rpx(isPrimary ? 8 : 6);
    roundRect(ctx, x, y, width, height, this.rpx(isPrimary ? 16 : 12));
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // 文字
    ctx.fillStyle = isPrimary ? '#000000' : '#FFFFFF';
    ctx.font = `bold ${this.rpx(isPrimary ? 44 : 36)}px Arial Black, Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + width / 2, y + height / 2);
  }

  /**
   * 渲染右上角按钮
   */
  renderTopButtons(ctx, soundEnabled) {
    const x = SCREEN.WIDTH - this.rpx(20) - this.rpx(100);
    const buttonSize = this.rpx(100);
    const gap = this.rpx(20);

    const buttons = [
      { emoji: '📢', y: this.rpx(100) },
      { emoji: soundEnabled ? '🔊' : '🔇', y: this.rpx(100) + buttonSize + gap },
      { emoji: '⚙️', y: this.rpx(100) + (buttonSize + gap) * 2 }
    ];

    buttons.forEach(btn => {
      // 背景
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = this.rpx(2);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = this.rpx(12);
      ctx.shadowOffsetY = this.rpx(4);
      roundRect(ctx, x, btn.y, buttonSize, buttonSize, this.rpx(12));
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Emoji
      ctx.font = `${this.rpx(48)}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(btn.emoji, x + buttonSize / 2, btn.y + buttonSize / 2);
    });
  }

  /**
   * 渲染版权信息
   */
  renderCopyright(ctx) {
    const texts = [
      '《健康公告内容》',
      '抵制不良游戏,拒绝盗版游戏。注意自我保护,谨防受骗上当。',
      '适度游戏益脑,沉迷游戏伤身。合理安排时间,享受健康生活。',
      '著作权：北京易网科技有限公司',
      '登记号：2019SR0199223'
    ];

    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = `${this.rpx(20)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    const startY = SCREEN.HEIGHT - this.rpx(20) - texts.length * this.rpx(20) * 1.4;

    texts.forEach((text, index) => {
      ctx.fillText(text, SCREEN.WIDTH / 2, startY + index * this.rpx(20) * 1.4);
    });
  }
}

export default new TemplateRenderer();
