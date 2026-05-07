/**
 * 主页场景
 * 显示战力、球队信息和开始比赛按钮
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, SCENES, EVENTS } from '../utils/Constants.js';
import { formatNumber, roundRect } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';
import matchManager from '../managers/MatchManager.js';

class HomeScene extends Scene {
  constructor() {
    super('home');
    this.startButton = null;
    this.navButtons = [];
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 创建开始比赛按钮
    this.startButton = new Button({
      x: SCREEN.WIDTH / 2 - 120,
      y: SCREEN.HEIGHT * 0.6,
      width: 240,
      height: 50,
      text: 'Start Match',
      bgColor: COLORS.BTN_PRIMARY,
      fontSize: 18,
      onClick: () => this.onStartMatch()
    });

    // 创建底部导航按钮
    this.createNavButtons();

    // 添加触摸处理器
    this.addTouchHandler(this.startButton);
    this.navButtons.forEach(btn => this.addTouchHandler(btn));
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
        bgColor: item.id === 'home' ? COLORS.BTN_PRIMARY : COLORS.BTN_DARK,
        fontSize: 14,
        onClick: () => this.onNavClick(item.scene)
      });

      this.navButtons.push(button);
    });
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    console.log('Entering HomeScene');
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

    // 绘制顶部栏
    this.renderTopBar(ctx);

    // 绘制战力显示
    this.renderPowerDisplay(ctx);

    // 绘制球队徽章
    this.renderTeamBadge(ctx);

    // 绘制开始按钮
    this.startButton.render(ctx);

    // 绘制底部导航
    this.navButtons.forEach(btn => btn.render(ctx));

    ctx.restore();
  }

  /**
   * 渲染背景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderBackground(ctx) {
    // 渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN.HEIGHT);
    gradient.addColorStop(0, '#0a1f2e');
    gradient.addColorStop(1, '#1a4d2e');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 绘制球场图案（简化）
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;

    // 中圈
    ctx.beginPath();
    ctx.arc(SCREEN.WIDTH / 2, SCREEN.HEIGHT * 0.4, 80, 0, Math.PI * 2);
    ctx.stroke();

    // 中线
    ctx.beginPath();
    ctx.moveTo(0, SCREEN.HEIGHT * 0.4);
    ctx.lineTo(SCREEN.WIDTH, SCREEN.HEIGHT * 0.4);
    ctx.stroke();
  }

  /**
   * 渲染顶部栏
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderTopBar(ctx) {
    const userData = dataManager.getUserData();
    const gold = userData.gold;

    // 绘制金币显示
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    roundRect(ctx, SCREEN.WIDTH - 150, 10, 140, 40, 20);
    ctx.fill();

    ctx.fillStyle = COLORS.TEXT_GOLD;
    ctx.font = `${16}px ${FONTS.NUMBER}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`💰 ${formatNumber(gold)}`, SCREEN.WIDTH - 20, 30);
  }

  /**
   * 渲染战力显示
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderPowerDisplay(ctx) {
    const gameData = dataManager.getGameData();
    const power = gameData.power;

    // 绘制战力标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.fillText('Power:', SCREEN.WIDTH / 2, SCREEN.HEIGHT * 0.25);

    // 绘制战力值
    ctx.fillStyle = COLORS.TEXT_GOLD;
    ctx.font = `bold ${48}px ${FONTS.NUMBER}`;
    ctx.fillText(power, SCREEN.WIDTH / 2, SCREEN.HEIGHT * 0.32);
  }

  /**
   * 渲染球队徽章
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderTeamBadge(ctx) {
    const gameData = dataManager.getGameData();
    const teamName = gameData.teamName;

    // 绘制徽章背景
    ctx.fillStyle = COLORS.BTN_PRIMARY;
    ctx.beginPath();
    ctx.arc(SCREEN.WIDTH / 2, SCREEN.HEIGHT * 0.45, 50, 0, Math.PI * 2);
    ctx.fill();

    // 绘制徽章图标（简化为文字）
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${40}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚽', SCREEN.WIDTH / 2, SCREEN.HEIGHT * 0.45);

    // 绘制球队名称
    ctx.font = `${18}px ${FONTS.BODY}`;
    ctx.fillText(teamName, SCREEN.WIDTH / 2, SCREEN.HEIGHT * 0.52);
  }

  /**
   * 开始比赛按钮点击
   */
  onStartMatch() {
    console.log('Start Match clicked');

    // 生成对手
    const playerPower = dataManager.getTeamPower();
    const opponent = matchManager.generateOpponent(playerPower);

    // 开始比赛
    matchManager.startMatch(opponent.power, opponent.name);

    // 切换到比赛场景
    this.emit(EVENTS.SCENE_CHANGE, SCENES.MATCH);
  }

  /**
   * 导航按钮点击
   * @param {string} scene - 场景名称
   */
  onNavClick(scene) {
    if (scene !== SCENES.HOME) {
      console.log(`Navigate to ${scene}`);
      this.emit(EVENTS.SCENE_CHANGE, scene);
    }
  }
}

export default HomeScene;
