/**
 * 转会市场场景
 * 显示可购买的球员列表
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import PlayerCard from '../components/PlayerCard.js';
import { COLORS, FONTS, SCREEN, SCENES, EVENTS, NOTIFICATION_TYPES } from '../utils/Constants.js';
import { formatGold, formatTime } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';
import playerManager from '../managers/PlayerManager.js';

class TransferScene extends Scene {
  constructor() {
    super('transfer');
    this.playerCards = [];
    this.buyButtons = [];
    this.refreshButton = null;
    this.navButtons = [];
    this.marketPlayers = [];
    this.refreshCooldown = 300; // 5分钟
    this.lastRefreshTime = 0;
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 创建刷新按钮
    this.refreshButton = new Button({
      x: SCREEN.WIDTH / 2 - 100,
      y: SCREEN.HEIGHT - 140,
      width: 200,
      height: 44,
      text: 'Refresh (5:00)',
      bgColor: COLORS.BTN_SECONDARY,
      onClick: () => this.onRefresh()
    });

    // 创建导航按钮
    this.createNavButtons();

    // 加载市场数据
    this.loadMarketData();

    // 创建球员卡片和购买按钮
    this.createMarketUI();

    // 添加触摸处理器
    this.addTouchHandler(this.refreshButton);
    this.navButtons.forEach(btn => this.addTouchHandler(btn));
    this.playerCards.forEach(card => this.addTouchHandler(card));
    this.buyButtons.forEach(btn => this.addTouchHandler(btn));
  }

  /**
   * 加载市场数据
   */
  loadMarketData() {
    const marketData = dataManager.getMarketData();

    if (marketData.players.length === 0 || Date.now() - marketData.lastRefreshTime > this.refreshCooldown * 1000) {
      // 生成新的市场球员
      this.refreshMarket();
    } else {
      this.marketPlayers = marketData.players;
      this.lastRefreshTime = marketData.lastRefreshTime;
    }
  }

  /**
   * 刷新市场
   */
  refreshMarket() {
    this.marketPlayers = playerManager.generateMarketPlayers(6);
    this.lastRefreshTime = Date.now();

    // 保存到数据管理器
    const marketData = dataManager.getMarketData();
    marketData.players = this.marketPlayers;
    marketData.lastRefreshTime = this.lastRefreshTime;
    dataManager.saveMarketData();

    // 刷新UI
    this.updateMarketUI();
  }

  /**
   * 创建市场UI
   */
  createMarketUI() {
    const startY = 100;
    const cardWidth = (SCREEN.WIDTH - 60) / 3;
    const cardHeight = 140;
    const spacing = 10;

    this.marketPlayers.forEach((player, index) => {
      const row = Math.floor(index / 3);
      const col = index % 3;

      const cardX = 20 + col * (cardWidth + spacing);
      const cardY = startY + row * (cardHeight + 60);

      // 创建球员卡片
      const card = new PlayerCard({
        x: cardX,
        y: cardY,
        width: cardWidth,
        height: cardHeight,
        player: player,
        showDetails: true
      });

      // 创建购买按钮
      const buyButton = new Button({
        x: cardX,
        y: cardY + cardHeight + 5,
        width: cardWidth,
        height: 36,
        text: `Buy ${formatGold(player.price)}`,
        bgColor: COLORS.BTN_SECONDARY,
        fontSize: 12,
        onClick: () => this.onBuyPlayer(index)
      });

      this.playerCards.push(card);
      this.buyButtons.push(buyButton);
    });
  }

  /**
   * 更新市场UI
   */
  updateMarketUI() {
    // 清空现有UI
    this.playerCards = [];
    this.buyButtons = [];
    this.clearTouchHandlers();

    // 重新创建UI
    this.createMarketUI();

    // 重新添加触摸处理器
    this.addTouchHandler(this.refreshButton);
    this.navButtons.forEach(btn => this.addTouchHandler(btn));
    this.playerCards.forEach(card => this.addTouchHandler(card));
    this.buyButtons.forEach(btn => this.addTouchHandler(btn));
  }

  /**
   * 创建导航按钮
   */
  createNavButtons() {
    const navItems = [
      { id: 'squad', label: '阵容', scene: SCENES.SQUAD },
      { id: 'transfer', label: '转会', scene: SCENES.TRANSFER },
      { id: 'home', label: '主页', scene: SCENES.HOME },
      { id: 'schedule', label: '赛程', scene: SCENES.SCHEDULE },
      { id: 'profile', label: '我的', scene: SCENES.PROFILE }
    ];

    const buttonWidth = SCREEN.WIDTH / navItems.length;
    const buttonHeight = 60;
    const buttonY = SCREEN.HEIGHT - buttonHeight;

    navItems.forEach((item, index) => {
      const button = new Button({
        x: index * buttonWidth,
        y: buttonY,
        width: buttonWidth,
        height: buttonHeight,
        text: item.label,
        bgColor: item.id === 'transfer' ? COLORS.BTN_PRIMARY : COLORS.BTN_DARK,
        fontSize: 14,
        onClick: () => this.onNavClick(item.scene)
      });

      this.navButtons.push(button);
    });
  }

  /**
   * 更新场景
   * @param {number} deltaTime - 时间差
   */
  update(deltaTime) {
    super.update(deltaTime);

    // 更新刷新按钮倒计时
    const elapsed = Math.floor((Date.now() - this.lastRefreshTime) / 1000);
    const remaining = Math.max(0, this.refreshCooldown - elapsed);

    if (remaining > 0) {
      this.refreshButton.setText(`Refresh (${formatTime(remaining)})`);
      this.refreshButton.setDisabled(true);
    } else {
      this.refreshButton.setText('Refresh');
      this.refreshButton.setDisabled(false);
    }
  }

  /**
   * 渲染场景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    // 绘制背景
    ctx.fillStyle = COLORS.BG_DARK;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${20}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('Transfer Market', SCREEN.WIDTH / 2, 40);

    // 绘制金币显示
    const gold = dataManager.getGold();
    ctx.font = `${16}px ${FONTS.NUMBER}`;
    ctx.fillStyle = COLORS.TEXT_GOLD;
    ctx.fillText(`💰 ${formatGold(gold)}`, SCREEN.WIDTH / 2, 70);

    // 绘制球员卡片
    this.playerCards.forEach(card => card.render(ctx));

    // 绘制购买按钮
    this.buyButtons.forEach(btn => btn.render(ctx));

    // 绘制刷新按钮
    this.refreshButton.render(ctx);

    // 绘制导航栏
    this.navButtons.forEach(btn => btn.render(ctx));

    ctx.restore();
  }

  /**
   * 购买球员
   * @param {number} index - 球员索引
   */
  onBuyPlayer(index) {
    const player = this.marketPlayers[index];

    if (!player) return;

    // 检查金币是否足够
    if (dataManager.getGold() < player.price) {
      this.emit(EVENTS.NOTIFICATION, {
        message: '金币不足！',
        type: NOTIFICATION_TYPES.ERROR
      });
      return;
    }

    // 扣除金币
    if (dataManager.spendGold(player.price)) {
      // 添加球员到替补席
      const squadData = dataManager.getSquadData();
      squadData.bench.push(player);
      dataManager.saveSquadData();

      // 从市场移除
      this.marketPlayers.splice(index, 1);

      // 保存市场数据
      const marketData = dataManager.getMarketData();
      marketData.players = this.marketPlayers;
      dataManager.saveMarketData();

      // 刷新UI
      this.updateMarketUI();

      this.emit(EVENTS.NOTIFICATION, {
        message: `成功购买 ${player.name}！`,
        type: NOTIFICATION_TYPES.SUCCESS
      });
    }
  }

  /**
   * 刷新按钮点击
   */
  onRefresh() {
    const elapsed = Math.floor((Date.now() - this.lastRefreshTime) / 1000);

    if (elapsed >= this.refreshCooldown) {
      this.refreshMarket();
      this.emit(EVENTS.NOTIFICATION, {
        message: '市场已刷新！',
        type: NOTIFICATION_TYPES.SUCCESS
      });
    }
  }

  /**
   * 导航按钮点击
   * @param {string} scene - 场景名称
   */
  onNavClick(scene) {
    if (scene !== SCENES.TRANSFER) {
      this.emit(EVENTS.SCENE_CHANGE, scene);
    }
  }
}

export default TransferScene;
