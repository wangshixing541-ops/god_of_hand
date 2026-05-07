/**
 * 游戏主页场景（重构版）
 * 完整实现主页UI，包含顶部信息栏、中心功能区和底部导航
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, SCENES, EVENTS } from '../utils/Constants.js';
import { roundRect, formatNumber, isPointInRect } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';

class MainHomeScene extends Scene {
  constructor() {
    super('main_home');

    // 顶部按钮
    this.rechargeButton = null;

    // 中心区域按钮
    this.welfareButton = null;
    this.scheduledActivityButton = null;
    this.pointsPlayerButton = null;
    this.gameGuideButton = null;
    this.pvpButton = null;
    this.legendStarButton = null;
    this.vipButton = null;
    this.mainMatchButton = null;

    // 底部功能按钮
    this.transferButton = null;
    this.trainingButton = null;
    this.focusButton = null;
    this.selectionButton = null;
    this.financeButton = null;
    this.dataButton = null;

    // 更多功能按钮
    this.customerServiceButton = null;
    this.gameCircleButton = null;
    this.collectionGuideButton = null;
    this.shareButton = null;

    // 底部导航按钮
    this.navButtons = [];

    // 用户数据
    this.userData = null;
    this.gameData = null;
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 加载用户数据
    this.loadUserData();

    // 创建顶部充值按钮
    this.createRechargeButton();

    // 创建中心区域按钮
    this.createCenterButtons();

    // 创建底部功能按钮
    this.createBottomFunctionButtons();

    // 创建更多功能按钮
    this.createMoreButtons();

    // 创建底部导航
    this.createBottomNavigation();
  }

  /**
   * 加载用户数据
   */
  loadUserData() {
    this.userData = dataManager.getUserData();
    this.gameData = dataManager.getGameData();
  }

  /**
   * 创建充值按钮
   */
  createRechargeButton() {
    this.rechargeButton = new Button({
      x: SCREEN.WIDTH - 80,
      y: 140,
      width: 70,
      height: 70,
      text: '充值',
      bgColor: COLORS.PRIMARY_GOLD,
      fontSize: 16,
      onClick: () => this.onRecharge()
    });

    this.addTouchHandler(this.rechargeButton);
  }

  /**
   * 创建中心区域按钮
   */
  createCenterButtons() {
    const buttonWidth = (SCREEN.WIDTH - 50) / 4;
    const buttonHeight = 120;
    const startX = 10;
    const startY = 260;
    const spacing = 5;

    // 第一行：福利、定时活动、积分球员、游戏攻略
    const row1Buttons = [
      { text: '福利', color: '#8B7355', icon: '🎁' },
      { text: '定时活动', color: '#9B59B6', icon: '📅' },
      { text: '积分球员', color: '#E74C3C', icon: '⚽' },
      { text: '游戏攻略', color: '#F39C12', icon: '📋' }
    ];

    row1Buttons.forEach((btn, index) => {
      const button = new Button({
        x: startX + index * (buttonWidth + spacing),
        y: startY,
        width: buttonWidth,
        height: buttonHeight,
        text: btn.text,
        bgColor: btn.color,
        fontSize: 14,
        onClick: () => this.onCenterButtonClick(btn.text)
      });

      if (index === 0) this.welfareButton = button;
      else if (index === 1) this.scheduledActivityButton = button;
      else if (index === 2) this.pointsPlayerButton = button;
      else if (index === 3) this.gameGuideButton = button;

      this.addTouchHandler(button);
    });

    // 第二行：PVP对战、传奇巨星
    const row2Y = startY + buttonHeight + spacing;
    const largeButtonWidth = (SCREEN.WIDTH - 20) / 2 - 5;
    const largeButtonHeight = 140;

    this.pvpButton = new Button({
      x: startX,
      y: row2Y,
      width: largeButtonWidth,
      height: largeButtonHeight,
      text: 'PVP对战',
      bgColor: '#3498DB',
      fontSize: 18,
      onClick: () => this.onCenterButtonClick('PVP对战')
    });

    this.legendStarButton = new Button({
      x: startX + largeButtonWidth + 10,
      y: row2Y,
      width: largeButtonWidth,
      height: largeButtonHeight,
      text: '传奇巨星',
      bgColor: '#ECF0F1',
      textColor: '#3498DB',
      fontSize: 18,
      onClick: () => this.onCenterButtonClick('传奇巨星')
    });

    this.addTouchHandler(this.pvpButton);
    this.addTouchHandler(this.legendStarButton);

    // 第三行：VIP、主线比赛
    const row3Y = row2Y + largeButtonHeight + spacing;
    const row3ButtonHeight = 140;

    this.vipButton = new Button({
      x: startX,
      y: row3Y,
      width: largeButtonWidth,
      height: row3ButtonHeight,
      text: 'VIP',
      bgColor: '#2ECC71',
      fontSize: 18,
      onClick: () => this.onCenterButtonClick('VIP')
    });

    this.mainMatchButton = new Button({
      x: startX + largeButtonWidth + 10,
      y: row3Y,
      width: largeButtonWidth,
      height: row3ButtonHeight,
      text: '主线比赛',
      bgColor: '#3498DB',
      fontSize: 18,
      onClick: () => this.onCenterButtonClick('主线比赛')
    });

    this.addTouchHandler(this.vipButton);
    this.addTouchHandler(this.mainMatchButton);
  }

  /**
   * 创建底部功能按钮
   */
  createBottomFunctionButtons() {
    const buttonWidth = (SCREEN.WIDTH - 70) / 6;
    const buttonHeight = 70;
    const startX = 10;
    const startY = SCREEN.HEIGHT - 280;
    const spacing = 10;

    const buttons = [
      { text: '转会', icon: '🔄', key: 'transfer' },
      { text: '训练', icon: '🏋️', key: 'training' },
      { text: '焦点', icon: '📹', key: 'focus' },
      { text: '选秀', icon: '🔍', key: 'selection' },
      { text: '财务', icon: '💰', key: 'finance' },
      { text: '资料', icon: '📋', key: 'data' }
    ];

    buttons.forEach((btn, index) => {
      const button = new Button({
        x: startX + index * (buttonWidth + spacing),
        y: startY,
        width: buttonWidth,
        height: buttonHeight,
        text: btn.text,
        bgColor: '#3498DB',
        fontSize: 12,
        onClick: () => this.onBottomFunctionClick(btn.text)
      });

      // 保存按钮引用
      if (btn.key === 'transfer') this.transferButton = button;
      else if (btn.key === 'training') this.trainingButton = button;
      else if (btn.key === 'focus') this.focusButton = button;
      else if (btn.key === 'selection') this.selectionButton = button;
      else if (btn.key === 'finance') this.financeButton = button;
      else if (btn.key === 'data') this.dataButton = button;

      this.addTouchHandler(button);
    });
  }

  /**
   * 创建更多功能按钮
   */
  createMoreButtons() {
    const buttonWidth = (SCREEN.WIDTH - 50) / 4;
    const buttonHeight = 60;
    const startX = 10;
    const startY = SCREEN.HEIGHT - 200;
    const spacing = 10;

    const buttons = [
      { text: '客服', icon: '👤' },
      { text: '游戏圈', icon: '🎮' },
      { text: '收藏指南', icon: '📁' },
      { text: '分享', icon: '📤' }
    ];

    buttons.forEach((btn, index) => {
      const button = new Button({
        x: startX + index * (buttonWidth + spacing),
        y: startY,
        width: buttonWidth,
        height: buttonHeight,
        text: btn.text,
        bgColor: '#5D6D7E',
        fontSize: 12,
        onClick: () => this.onMoreButtonClick(btn.text)
      });

      if (index === 0) this.customerServiceButton = button;
      else if (index === 1) this.gameCircleButton = button;
      else if (index === 2) this.collectionGuideButton = button;
      else if (index === 3) this.shareButton = button;

      this.addTouchHandler(button);
    });
  }

  /**
   * 创建底部导航
   */
  createBottomNavigation() {
    const navItems = [
      { id: 'home', label: '主页', icon: '🏠' },
      { id: 'squad', label: '阵容', icon: '⚽' },
      { id: 'training', label: '培养', icon: '📈' },
      { id: 'bag', label: '背包', icon: '🎒' },
      { id: 'shop', label: '商城', icon: '🛒' },
      { id: 'more', label: '更多', icon: '⋯' }
    ];

    const buttonWidth = SCREEN.WIDTH / navItems.length;
    const buttonHeight = 70;
    const buttonY = SCREEN.HEIGHT - 70;

    navItems.forEach((item, index) => {
      const button = new Button({
        x: index * buttonWidth,
        y: buttonY,
        width: buttonWidth,
        height: buttonHeight,
        text: item.label,
        bgColor: item.id === 'home' ? '#3498DB' : '#2C3E50',
        fontSize: 12,
        onClick: () => this.onNavClick(item.id)
      });

      this.navButtons.push(button);
      this.addTouchHandler(button);
    });
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    this.loadUserData();
  }

  /**
   * 渲染场景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    // 绘制背景
    this.renderBackground(ctx);

    // 绘制顶部信息栏
    this.renderTopBar(ctx);

    // 绘制月活动标签
    this.renderMonthlyActivity(ctx);

    // 绘制中心区域按钮
    this.renderCenterButtons(ctx);

    // 绘制底部功能按钮
    this.renderBottomFunctionButtons(ctx);

    // 绘制更多功能按钮
    this.renderMoreButtons(ctx);

    // 绘制系统消息
    this.renderSystemMessage(ctx);

    // 绘制底部导航
    this.renderBottomNavigation(ctx);

    ctx.restore();
  }

  /**
   * 渲染背景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderBackground(ctx) {
    // 深蓝色渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN.HEIGHT);
    gradient.addColorStop(0, '#1a2332');
    gradient.addColorStop(0.5, '#2c3e50');
    gradient.addColorStop(1, '#34495e');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 绘制六边形图案
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;

    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 15; j++) {
        const x = i * 60 + (j % 2) * 30;
        const y = j * 52;
        this.drawHexagon(ctx, x, y, 30);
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
   * 渲染顶部信息栏
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderTopBar(ctx) {
    const barHeight = 100;
    const barY = 140;

    // 绘制半透明背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    roundRect(ctx, 0, barY, SCREEN.WIDTH - 90, barHeight, 0);
    ctx.fill();

    // 绘制球队图标
    const iconSize = 60;
    const iconX = 15;
    const iconY = barY + 20;

    ctx.fillStyle = '#3498DB';
    ctx.strokeStyle = COLORS.PRIMARY_GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(iconX + iconSize / 2, iconY + iconSize / 2, iconSize / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 绘制VIP标签
    ctx.fillStyle = COLORS.PRIMARY_GOLD;
    ctx.font = `bold ${14}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText('VIP26', iconX + iconSize + 10, barY + 25);

    // 绘制球队名称和等级
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.fillText(`${this.gameData.teamName} LV.164`, iconX + iconSize + 70, barY + 25);

    // 绘制资源信息
    const resourceY = barY + 55;
    const resourceSpacing = 120;

    // 体力
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${14}px ${FONTS.BODY}`;
    ctx.fillText('⚡ 128/589', iconX + iconSize + 10, resourceY);

    // 钻石
    ctx.fillText('💎 14713', iconX + iconSize + 10 + resourceSpacing, resourceY);

    // 资金
    ctx.fillText(`💰 ${formatNumber(this.userData.gold)}`, iconX + iconSize + 10 + resourceSpacing * 2, resourceY);

    // 绘制充值按钮
    this.rechargeButton.render(ctx);
  }

  /**
   * 渲染月活动标签
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderMonthlyActivity(ctx) {
    const tagX = SCREEN.WIDTH - 80;
    const tagY = 260;
    const tagWidth = 70;
    const tagHeight = 70;

    ctx.fillStyle = '#E74C3C';
    roundRect(ctx, tagX, tagY, tagWidth, tagHeight, 8);
    ctx.fill();

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${14}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.fillText('月活动', tagX + tagWidth / 2, tagY + tagHeight / 2);
  }

  /**
   * 渲染中心区域按钮
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderCenterButtons(ctx) {
    // 渲染所有中心按钮
    if (this.welfareButton) this.welfareButton.render(ctx);
    if (this.scheduledActivityButton) this.scheduledActivityButton.render(ctx);
    if (this.pointsPlayerButton) this.pointsPlayerButton.render(ctx);
    if (this.gameGuideButton) this.gameGuideButton.render(ctx);
    if (this.pvpButton) this.pvpButton.render(ctx);
    if (this.legendStarButton) this.legendStarButton.render(ctx);
    if (this.vipButton) this.vipButton.render(ctx);
    if (this.mainMatchButton) this.mainMatchButton.render(ctx);
  }

  /**
   * 渲染底部功能按钮
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderBottomFunctionButtons(ctx) {
    if (this.transferButton) this.transferButton.render(ctx);
    if (this.trainingButton) this.trainingButton.render(ctx);
    if (this.focusButton) this.focusButton.render(ctx);
    if (this.selectionButton) this.selectionButton.render(ctx);
    if (this.financeButton) this.financeButton.render(ctx);
    if (this.dataButton) this.dataButton.render(ctx);
  }

  /**
   * 渲染更多功能按钮
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderMoreButtons(ctx) {
    if (this.customerServiceButton) this.customerServiceButton.render(ctx);
    if (this.gameCircleButton) this.gameCircleButton.render(ctx);
    if (this.collectionGuideButton) this.collectionGuideButton.render(ctx);
    if (this.shareButton) this.shareButton.render(ctx);
  }

  /**
   * 渲染系统消息
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderSystemMessage(ctx) {
    const msgY = SCREEN.HEIGHT - 130;
    const msgHeight = 50;

    // 系统消息背景
    ctx.fillStyle = 'rgba(231, 76, 60, 0.8)';
    roundRect(ctx, 10, msgY, SCREEN.WIDTH - 20, 20, 4);
    ctx.fill();

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${12}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText('系统  天降好运，【大连Visar】在【任意球大师】中额外获得15钻石', 15, msgY + 15);

    // 公会消息背景
    ctx.fillStyle = 'rgba(46, 204, 113, 0.8)';
    roundRect(ctx, 10, msgY + 25, SCREEN.WIDTH - 20, 20, 4);
    ctx.fill();

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.fillText('公会  【大连Visar】领取了公会战挑战【维拉人】的奖励。', 15, msgY + 40);
  }

  /**
   * 渲染底部导航
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderBottomNavigation(ctx) {
    this.navButtons.forEach(btn => btn.render(ctx));
  }

  /**
   * 充值按钮点击
   */
  onRecharge() {
    console.log('Recharge clicked');
    this.emit(EVENTS.NOTIFICATION, {
      message: '充值功能开发中',
      type: 'info'
    });
  }

  /**
   * 中心按钮点击
   * @param {string} buttonName - 按钮名称
   */
  onCenterButtonClick(buttonName) {
    console.log(`Center button clicked: ${buttonName}`);
    this.emit(EVENTS.NOTIFICATION, {
      message: `${buttonName}功能开发中`,
      type: 'info'
    });
  }

  /**
   * 底部功能按钮点击
   * @param {string} buttonName - 按钮名称
   */
  onBottomFunctionClick(buttonName) {
    console.log(`Bottom function clicked: ${buttonName}`);

    if (buttonName === '转会') {
      this.emit(EVENTS.SCENE_CHANGE, SCENES.TRANSFER);
    } else {
      this.emit(EVENTS.NOTIFICATION, {
        message: `${buttonName}功能开发中`,
        type: 'info'
      });
    }
  }

  /**
   * 更多按钮点击
   * @param {string} buttonName - 按钮名称
   */
  onMoreButtonClick(buttonName) {
    console.log(`More button clicked: ${buttonName}`);
    this.emit(EVENTS.NOTIFICATION, {
      message: `${buttonName}功能开发中`,
      type: 'info'
    });
  }

  /**
   * 导航按钮点击
   * @param {string} navId - 导航ID
   */
  onNavClick(navId) {
    console.log(`Nav clicked: ${navId}`);

    // 更新导航按钮状态
    this.navButtons.forEach((btn, index) => {
      const navItems = ['home', 'squad', 'training', 'bag', 'shop', 'more'];
      btn.bgColor = navItems[index] === navId ? '#3498DB' : '#2C3E50';
    });

    // 跳转到对应场景
    if (navId === 'squad') {
      this.emit(EVENTS.SCENE_CHANGE, 'new_squad');
    } else if (navId !== 'home') {
      this.emit(EVENTS.NOTIFICATION, {
        message: `${navId}功能开发中`,
        type: 'info'
      });
    }
  }
}

export default MainHomeScene;
