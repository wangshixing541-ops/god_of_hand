/**
 * 阵容管理场景
 * 显示球队阵型和球员卡片
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import PlayerCard from '../components/PlayerCard.js';
import { COLORS, FONTS, SCREEN, SCENES } from '../utils/Constants.js';
import { roundRect } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';
import { FORMATION_433 } from '../data/formations.js';

class SquadScene extends Scene {
  constructor() {
    super('squad');
    this.playerCards = [];
    this.autofillButton = null;
    this.navButtons = [];
    this.selectedPosition = null;
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 创建自动填充按钮
    this.autofillButton = new Button({
      x: SCREEN.WIDTH / 2 - 80,
      y: SCREEN.HEIGHT - 140,
      width: 160,
      height: 44,
      text: 'Autofill',
      bgColor: COLORS.BTN_PRIMARY,
      onClick: () => this.onAutofill()
    });

    // 创建导航按钮
    this.createNavButtons();

    // 创建球员卡片
    this.createPlayerCards();

    // 添加触摸处理器
    this.addTouchHandler(this.autofillButton);
    this.navButtons.forEach(btn => this.addTouchHandler(btn));
    this.playerCards.forEach(card => this.addTouchHandler(card));
  }

  /**
   * 创建球员卡片
   */
  createPlayerCards() {
    const squadData = dataManager.getSquadData();
    const formation = FORMATION_433;

    // 球场区域
    const fieldX = 20;
    const fieldY = 80;
    const fieldWidth = SCREEN.WIDTH - 40;
    const fieldHeight = SCREEN.HEIGHT - 260;

    formation.positions.forEach((pos, index) => {
      const cardX = fieldX + pos.x * fieldWidth - 40;
      const cardY = fieldY + pos.y * fieldHeight - 55;

      const card = new PlayerCard({
        x: cardX,
        y: cardY,
        width: 80,
        height: 110,
        player: squadData.starters[index],
        showDetails: false,
        onClick: (player) => this.onPlayerCardClick(index, player)
      });

      this.playerCards.push(card);
    });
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
        bgColor: item.id === 'squad' ? COLORS.BTN_PRIMARY : COLORS.BTN_DARK,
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
    this.refreshPlayerCards();
  }

  /**
   * 刷新球员卡片
   */
  refreshPlayerCards() {
    const squadData = dataManager.getSquadData();
    this.playerCards.forEach((card, index) => {
      card.setPlayer(squadData.starters[index]);
    });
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

    // 绘制标题
    this.renderTitle(ctx);

    // 绘制球场
    this.renderField(ctx);

    // 绘制球员卡片
    this.playerCards.forEach(card => card.render(ctx));

    // 绘制自动填充按钮
    this.autofillButton.render(ctx);

    // 绘制导航栏
    this.navButtons.forEach(btn => btn.render(ctx));

    ctx.restore();
  }

  /**
   * 渲染背景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderBackground(ctx) {
    ctx.fillStyle = COLORS.BG_DARK;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);
  }

  /**
   * 渲染标题
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderTitle(ctx) {
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${20}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('Squad Management', SCREEN.WIDTH / 2, 40);
  }

  /**
   * 渲染球场
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderField(ctx) {
    const fieldX = 20;
    const fieldY = 80;
    const fieldWidth = SCREEN.WIDTH - 40;
    const fieldHeight = SCREEN.HEIGHT - 260;

    // 绘制球场背景
    ctx.fillStyle = COLORS.BG_FIELD;
    roundRect(ctx, fieldX, fieldY, fieldWidth, fieldHeight, 12);
    ctx.fill();

    // 绘制球场线条
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;

    // 中线
    ctx.beginPath();
    ctx.moveTo(fieldX, fieldY + fieldHeight / 2);
    ctx.lineTo(fieldX + fieldWidth, fieldY + fieldHeight / 2);
    ctx.stroke();

    // 中圈
    ctx.beginPath();
    ctx.arc(fieldX + fieldWidth / 2, fieldY + fieldHeight / 2, 40, 0, Math.PI * 2);
    ctx.stroke();
  }

  /**
   * 球员卡片点击
   * @param {number} position - 位置索引
   * @param {Object} player - 球员对象
   */
  onPlayerCardClick(position, player) {
    console.log(`Player card clicked: position ${position}`, player);
    this.selectedPosition = position;
    // 这里可以打开球员选择弹窗
  }

  /**
   * 自动填充按钮点击
   */
  onAutofill() {
    console.log('Autofill clicked');
    // 自动填充逻辑：将替补席最强球员填入空位
    const squadData = dataManager.getSquadData();

    squadData.starters.forEach((player, index) => {
      if (!player && squadData.bench.length > 0) {
        // 从替补席取出第一个球员
        const benchPlayer = squadData.bench.shift();
        squadData.starters[index] = benchPlayer;
      }
    });

    dataManager.saveSquadData();
    dataManager.updateTeamPower();
    this.refreshPlayerCards();
  }

  /**
   * 导航按钮点击
   * @param {string} scene - 场景名称
   */
  onNavClick(scene) {
    if (scene !== SCENES.SQUAD) {
      this.emit('scene_change', scene);
    }
  }
}

export default SquadScene;
