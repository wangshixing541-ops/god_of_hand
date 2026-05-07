/**
 * 公告场景
 * 显示游戏公告列表
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, EVENTS } from '../utils/Constants.js';
import { roundRect, isPointInRect } from '../utils/Utils.js';
import { GAME_ANNOUNCEMENTS } from '../data/servers.js';

class AnnouncementScene extends Scene {
  constructor() {
    super('announcement');
    this.announcements = [];
    this.selectedAnnouncement = null;
    this.scrollOffset = 0;
    this.maxScroll = 0;
    this.closeButton = null;
    this.announcementButtons = [];
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 加载公告列表
    this.announcements = GAME_ANNOUNCEMENTS;

    // 创建关闭按钮
    this.closeButton = new Button({
      x: SCREEN.WIDTH - 70,
      y: 20,
      width: 50,
      height: 50,
      text: '✕',
      bgColor: 'rgba(0, 0, 0, 0.5)',
      textColor: COLORS.PRIMARY_GOLD,
      fontSize: 30,
      onClick: () => this.onClose()
    });

    this.addTouchHandler(this.closeButton);

    // 创建公告按钮
    this.createAnnouncementButtons();
  }

  /**
   * 创建公告按钮
   */
  createAnnouncementButtons() {
    const buttonWidth = SCREEN.WIDTH - 80;
    const buttonHeight = 80;
    const startX = 40;
    const startY = 120;
    const spacing = 15;

    this.announcements.forEach((announcement, index) => {
      const button = {
        x: startX,
        y: startY + index * (buttonHeight + spacing),
        width: buttonWidth,
        height: buttonHeight,
        announcement: announcement,
        onTouchStart: (touch) => {
          if (isPointInRect(touch.x, touch.y, {
            x: this.x,
            y: this.y - this.scrollOffset,
            width: this.width,
            height: this.height
          })) {
            return true;
          }
          return false;
        },
        onTouchEnd: (touch) => {
          if (isPointInRect(touch.x, touch.y, {
            x: this.x,
            y: this.y - this.scrollOffset,
            width: this.width,
            height: this.height
          })) {
            this.selectAnnouncement(announcement);
            return true;
          }
          return false;
        }
      };

      this.announcementButtons.push(button);
      this.addTouchHandler(button);
    });

    // 计算最大滚动距离
    this.maxScroll = Math.max(0, this.announcements.length * (buttonHeight + spacing) - (SCREEN.HEIGHT - 200));
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    this.selectedAnnouncement = null;
    this.scrollOffset = 0;
  }

  /**
   * 选择公告
   * @param {Object} announcement - 公告对象
   */
  selectAnnouncement(announcement) {
    this.selectedAnnouncement = announcement;
  }

  /**
   * 渲染场景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    // 绘制半透明背景遮罩
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    if (this.selectedAnnouncement) {
      // 显示公告详情
      this.renderAnnouncementDetail(ctx);
    } else {
      // 显示公告列表
      this.renderAnnouncementList(ctx);
    }

    // 绘制关闭按钮
    this.closeButton.render(ctx);

    ctx.restore();
  }

  /**
   * 渲染公告列表
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderAnnouncementList(ctx) {
    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${28}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('游戏公告', SCREEN.WIDTH / 2, 60);

    // 设置裁剪区域
    const listY = 100;
    const listHeight = SCREEN.HEIGHT - 150;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, listY, SCREEN.WIDTH, listHeight);
    ctx.clip();

    // 绘制公告项
    this.announcementButtons.forEach((button, index) => {
      const announcement = button.announcement;
      const y = button.y - this.scrollOffset;

      // 只绘制可见的公告
      if (y >= listY - button.height && y <= listY + listHeight) {
        this.renderAnnouncementItem(ctx, announcement, button.x, y, button.width, button.height);
      }
    });

    ctx.restore();
  }

  /**
   * 渲染单个公告项
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   * @param {Object} announcement - 公告对象
   * @param {number} x - X坐标
   * @param {number} y - Y坐标
   * @param {number} width - 宽度
   * @param {number} height - 高度
   */
  renderAnnouncementItem(ctx, announcement, x, y, width, height) {
    // 绘制背景
    ctx.fillStyle = announcement.important ? 'rgba(255, 215, 0, 0.2)' : 'rgba(255, 255, 255, 0.1)';
    roundRect(ctx, x, y, width, height, 8);
    ctx.fill();

    // 绘制边框
    ctx.strokeStyle = announcement.important ? COLORS.PRIMARY_GOLD : COLORS.TEXT_GRAY;
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, width, height, 8);
    ctx.stroke();

    // 绘制重要标签
    if (announcement.important) {
      ctx.fillStyle = COLORS.PRIMARY_GOLD;
      ctx.font = `bold ${12}px ${FONTS.BODY}`;
      ctx.textAlign = 'left';
      ctx.fillText('[重要]', x + 15, y + 25);
    }

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    const titleX = announcement.important ? x + 65 : x + 15;
    ctx.fillText(announcement.title, titleX, y + 25);

    // 绘制日期
    ctx.fillStyle = COLORS.TEXT_GRAY;
    ctx.font = `${12}px ${FONTS.BODY}`;
    ctx.fillText(announcement.date, x + 15, y + 50);

    // 绘制内容预览
    ctx.fillStyle = COLORS.TEXT_GRAY;
    ctx.font = `${14}px ${FONTS.BODY}`;
    const preview = announcement.content.substring(0, 30) + '...';
    ctx.fillText(preview, x + 100, y + 50);
  }

  /**
   * 渲染公告详情
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderAnnouncementDetail(ctx) {
    const announcement = this.selectedAnnouncement;

    // 绘制主面板
    const panelX = 30;
    const panelY = 80;
    const panelWidth = SCREEN.WIDTH - 60;
    const panelHeight = SCREEN.HEIGHT - 160;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 12);
    ctx.fill();

    ctx.strokeStyle = COLORS.PRIMARY_GOLD;
    ctx.lineWidth = 2;
    roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 12);
    ctx.stroke();

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${20}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText(announcement.title, SCREEN.WIDTH / 2, panelY + 40);

    // 绘制日期
    ctx.fillStyle = COLORS.TEXT_GRAY;
    ctx.font = `${14}px ${FONTS.BODY}`;
    ctx.fillText(announcement.date, SCREEN.WIDTH / 2, panelY + 70);

    // 绘制分割线
    ctx.strokeStyle = COLORS.TEXT_GRAY;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(panelX + 30, panelY + 90);
    ctx.lineTo(panelX + panelWidth - 30, panelY + 90);
    ctx.stroke();

    // 绘制内容
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';

    const lines = announcement.content.split('\n');
    const lineHeight = 30;
    const startY = panelY + 120;

    lines.forEach((line, index) => {
      // 自动换行
      const maxWidth = panelWidth - 60;
      const words = line.split('');
      let currentLine = '';
      let currentY = startY + index * lineHeight;

      for (let i = 0; i < words.length; i++) {
        const testLine = currentLine + words[i];
        const metrics = ctx.measureText(testLine);

        if (metrics.width > maxWidth && i > 0) {
          ctx.fillText(currentLine, panelX + 30, currentY);
          currentLine = words[i];
          currentY += lineHeight;
        } else {
          currentLine = testLine;
        }
      }
      ctx.fillText(currentLine, panelX + 30, currentY);
    });

    // 绘制返回按钮
    const backButton = new Button({
      x: SCREEN.WIDTH / 2 - 60,
      y: panelY + panelHeight - 60,
      width: 120,
      height: 44,
      text: '返回',
      bgColor: COLORS.BTN_SECONDARY,
      fontSize: 16,
      onClick: () => {
        this.selectedAnnouncement = null;
      }
    });

    backButton.render(ctx);

    // 临时添加触摸处理
    if (!this.backButtonHandler) {
      this.backButtonHandler = backButton;
      this.addTouchHandler(backButton);
    }
  }

  /**
   * 关闭按钮点击
   */
  onClose() {
    if (this.selectedAnnouncement) {
      this.selectedAnnouncement = null;
    } else {
      this.emit(EVENTS.SCENE_CHANGE, 'login');
    }
  }

  /**
   * 处理触摸移动（用于滚动）
   * @param {Object} touch - 触摸对象
   */
  onTouchMove(touch) {
    // 简单的滚动实现
    if (this.lastTouchY !== undefined) {
      const deltaY = touch.y - this.lastTouchY;
      this.scrollOffset = Math.max(0, Math.min(this.maxScroll, this.scrollOffset - deltaY));
    }
    this.lastTouchY = touch.y;
  }

  /**
   * 处理触摸结束
   * @param {Object} touch - 触摸对象
   */
  onTouchEnd(touch) {
    super.onTouchEnd(touch);
    this.lastTouchY = undefined;
  }
}

export default AnnouncementScene;
