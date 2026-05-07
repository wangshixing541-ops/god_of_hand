/**
 * 阵容管理场景（重构版）
 * 完整实现阵容管理功能，包含阵型选择、战术选择、球员配置等
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import PlayerCard from '../components/PlayerCard.js';
import { COLORS, FONTS, SCREEN, SCENES, EVENTS, NOTIFICATION_TYPES } from '../utils/Constants.js';
import { roundRect, formatNumber, isPointInRect, calculateTeamPower } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';
import { INITIAL_SQUAD } from '../data/players.js';
import { ALL_FORMATIONS, getFormationById } from '../data/formations.js';
import { ALL_TACTICS, getTacticByName } from '../data/tactics.js';

class NewSquadScene extends Scene {
  constructor() {
    super('new_squad');

    // Tab按钮
    this.squadTabButton = null;
    this.coachTabButton = null;
    this.currentTab = 'squad'; // squad, coach

    // 阵型和战术
    this.formations = ['5-4-1', '4-4-2', '3-5-2', '4-3-3', '3-4-3'];
    this.tactics = ['中场远射', '中场拦截', '传控', '大巴战术', '全攻全守'];
    this.currentFormation = '4-3-3';
    this.currentTactic = '传控';

    // 阵型选择器
    this.formationButton = null;
    this.tacticButton = null;

    // 球员位置筛选
    this.positionFilters = ['全部', '前锋', '中场', '后卫', '门将'];
    this.currentFilter = '全部';
    this.filterButtons = [];

    // 球员列表
    this.allPlayers = []; // 所有球员
    this.squadPlayers = new Array(11).fill(null); // 阵容中的11名球员
    this.benchPlayers = []; // 替补球员
    this.playerCards = []; // 球员卡片UI

    // 底部按钮
    this.backButton = null;
    this.increaseButton = null;
    this.autoFillButton = null;
    this.saveButton = null;

    // 充值按钮
    this.rechargeButton = null;

    // 滚动偏移
    this.scrollOffset = 0;
    this.maxScroll = 0;

    // 球队容量
    this.maxPlayers = 35;
    this.currentPlayerCount = 0;

    // 选中的位置索引
    this.selectedPositionIndex = null;
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 初始化球员数据
    this.initializeSquad();

    // 创建充值按钮
    this.createRechargeButton();

    // 创建Tab按钮
    this.createTabButtons();

    // 创建阵型和战术选择器
    this.createFormationSelector();
    this.createTacticSelector();

    // 创建位置筛选按钮
    this.createFilterButtons();

    // 创建底部按钮
    this.createBottomButtons();

    // 创建球员卡片
    this.createPlayerCards();
  }

  /**
   * 初始化阵容
   */
  initializeSquad() {
    const squadData = dataManager.getSquadData();

    // 检查是否是第一次进入
    if (!squadData.initialized) {
      // 第一次进入，自动填充15名固定球员
      console.log('First time initialization: adding 15 initial players');

      // 使用初始球员池的前15名
      this.allPlayers = [...INITIAL_SQUAD].slice(0, 15);

      // 前11名作为首发
      this.squadPlayers = [...this.allPlayers.slice(0, 11)];

      // 剩余4名作为替补
      this.benchPlayers = [...this.allPlayers.slice(11, 15)];

      // 保存初始化状态
      squadData.initialized = true;
      squadData.starters = this.squadPlayers;
      squadData.bench = this.benchPlayers;
      squadData.reserves = [];
      squadData.formation = this.currentFormation;
      squadData.tactic = this.currentTactic;
      dataManager.saveSquadData();
      dataManager.updateTeamPower();
    } else {
      // 加载已有数据
      this.squadPlayers = squadData.starters || new Array(11).fill(null);
      this.benchPlayers = squadData.bench || [];
      this.allPlayers = [
        ...this.squadPlayers.filter(p => p !== null),
        ...this.benchPlayers,
        ...(squadData.reserves || [])
      ];
      this.currentFormation = squadData.formation || '4-3-3';
      this.currentTactic = squadData.tactic || '传控';
    }

    this.currentPlayerCount = this.allPlayers.length;
    console.log('Squad initialized:', {
      total: this.currentPlayerCount,
      starters: this.squadPlayers.filter(p => p !== null).length,
      bench: this.benchPlayers.length
    });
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
   * 创建Tab按钮
   */
  createTabButtons() {
    const tabWidth = SCREEN.WIDTH / 2;
    const tabHeight = 50;
    const tabY = 250;

    this.squadTabButton = new Button({
      x: 0,
      y: tabY,
      width: tabWidth,
      height: tabHeight,
      text: '球员阵容',
      bgColor: '#5D6D7E',
      fontSize: 18,
      onClick: () => this.switchTab('squad')
    });

    this.coachTabButton = new Button({
      x: tabWidth,
      y: tabY,
      width: tabWidth,
      height: tabHeight,
      text: '教练列表',
      bgColor: '#34495E',
      fontSize: 18,
      onClick: () => this.switchTab('coach')
    });

    this.addTouchHandler(this.squadTabButton);
    this.addTouchHandler(this.coachTabButton);
  }

  /**
   * 创建阵型选择器
   */
  createFormationSelector() {
    this.formationButton = new Button({
      x: 180,
      y: 310,
      width: 150,
      height: 40,
      text: this.currentFormation,
      bgColor: '#3498DB',
      fontSize: 16,
      onClick: () => this.showFormationSelector()
    });

    this.addTouchHandler(this.formationButton);
  }

  /**
   * 创建战术选择器
   */
  createTacticSelector() {
    this.tacticButton = new Button({
      x: 350,
      y: 310,
      width: 150,
      height: 40,
      text: this.currentTactic,
      bgColor: '#3498DB',
      fontSize: 16,
      onClick: () => this.showTacticSelector()
    });

    this.addTouchHandler(this.tacticButton);
  }

  /**
   * 创建位置筛选按钮
   */
  createFilterButtons() {
    const buttonWidth = SCREEN.WIDTH / this.positionFilters.length;
    const buttonHeight = 50;
    const buttonY = SCREEN.HEIGHT - 320;

    this.positionFilters.forEach((filter, index) => {
      const button = new Button({
        x: index * buttonWidth,
        y: buttonY,
        width: buttonWidth,
        height: buttonHeight,
        text: filter,
        bgColor: filter === this.currentFilter ? '#E74C3C' : '#8B0000',
        fontSize: 14,
        onClick: () => this.filterByPosition(filter)
      });

      this.filterButtons.push(button);
      this.addTouchHandler(button);
    });
  }

  /**
   * 创建底部按钮
   */
  createBottomButtons() {
    const buttonY = SCREEN.HEIGHT - 100;

    // 返回按钮
    this.backButton = new Button({
      x: 30,
      y: buttonY,
      width: 120,
      height: 50,
      text: '返回',
      bgColor: '#5D6D7E',
      fontSize: 16,
      onClick: () => this.onBack()
    });

    // 提升人数按钮
    this.increaseButton = new Button({
      x: 170,
      y: buttonY,
      width: 150,
      height: 50,
      text: '提升人数',
      bgColor: COLORS.PRIMARY_GOLD,
      fontSize: 16,
      onClick: () => this.onIncreasePlayers()
    });

    // 保存阵容按钮
    this.saveButton = new Button({
      x: SCREEN.WIDTH - 170,
      y: buttonY,
      width: 140,
      height: 50,
      text: '保存阵容',
      bgColor: '#2ECC71',
      fontSize: 16,
      onClick: () => this.onSaveSquad()
    });

    this.addTouchHandler(this.backButton);
    this.addTouchHandler(this.increaseButton);
    this.addTouchHandler(this.saveButton);
  }

  /**
   * 创建球员卡片
   */
  createPlayerCards() {
    // 清空现有卡片
    this.playerCards.forEach(card => this.removeTouchHandler(card));
    this.playerCards = [];

    // 获取筛选后的球员
    const filteredPlayers = this.getFilteredPlayers();

    // 创建球员卡片
    const cardWidth = (SCREEN.WIDTH - 60) / 5;
    const cardHeight = 120;
    const startX = 10;
    const startY = SCREEN.HEIGHT - 260;
    const spacing = 5;

    filteredPlayers.forEach((player, index) => {
      const col = index % 5;
      const row = Math.floor(index / 5);

      const card = new PlayerCard({
        x: startX + col * (cardWidth + spacing),
        y: startY - row * (cardHeight + spacing) + this.scrollOffset,
        width: cardWidth,
        height: cardHeight,
        player: player,
        showDetails: false,
        onClick: (p) => this.onPlayerCardClick(p)
      });

      this.playerCards.push(card);
      this.addTouchHandler(card);
    });
  }

  /**
   * 获取筛选后的球员
   */
  getFilteredPlayers() {
    if (this.currentFilter === '全部') {
      return this.allPlayers;
    }

    const positionMap = {
      '前锋': ['ST', 'LW', 'RW'],
      '中场': ['CM', 'LM', 'RM'],
      '后卫': ['CB', 'LB', 'RB'],
      '门将': ['GK']
    };

    const positions = positionMap[this.currentFilter] || [];
    return this.allPlayers.filter(p => positions.includes(p.position));
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    this.initializeSquad();
    this.createPlayerCards();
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

    // 绘制Tab栏
    this.renderTabs(ctx);

    if (this.currentTab === 'squad') {
      // 绘制阵容页面
      this.renderSquadTab(ctx);
    } else {
      // 绘制教练页面（暂未实现）
      this.renderCoachTab(ctx);
    }

    ctx.restore();
  }

  /**
   * 渲染背景
   */
  renderBackground(ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN.HEIGHT);
    gradient.addColorStop(0, '#1a2332');
    gradient.addColorStop(1, '#2c3e50');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);
  }

  /**
   * 渲染顶部信息栏
   */
  renderTopBar(ctx) {
    const barHeight = 100;
    const barY = 140;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    roundRect(ctx, 0, barY, SCREEN.WIDTH - 90, barHeight, 0);
    ctx.fill();

    // 球队图标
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

    const userData = dataManager.getUserData();
    const gameData = dataManager.getGameData();

    // VIP和球队信息
    ctx.fillStyle = COLORS.PRIMARY_GOLD;
    ctx.font = `bold ${14}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText('VIP26', iconX + iconSize + 10, barY + 25);

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.fillText(`${gameData.teamName} LV.164`, iconX + iconSize + 70, barY + 25);

    // 资源信息
    const resourceY = barY + 55;
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${14}px ${FONTS.BODY}`;
    ctx.fillText('⚡ 127/589', iconX + iconSize + 10, resourceY);
    ctx.fillText('💎 14713', iconX + iconSize + 130, resourceY);
    ctx.fillText(`💰 ${formatNumber(userData.gold)}`, iconX + iconSize + 250, resourceY);

    // 充值按钮
    this.rechargeButton.render(ctx);
  }

  /**
   * 渲染Tab栏
   */
  renderTabs(ctx) {
    this.squadTabButton.render(ctx);
    this.coachTabButton.render(ctx);
  }

  /**
   * 渲染阵容Tab
   */
  renderSquadTab(ctx) {
    // 绘制战力显示
    const totalPower = calculateTeamPower(this.squadPlayers.filter(p => p !== null));

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText('战力:', 20, 330);

    ctx.fillStyle = COLORS.PRIMARY_GOLD;
    ctx.font = `bold ${24}px ${FONTS.NUMBER}`;
    ctx.fillText(totalPower, 80, 330);

    // 绘制阵型和战术选择器
    this.formationButton.render(ctx);
    this.tacticButton.render(ctx);

    // 绘制球场和球员
    this.renderField(ctx);
    this.renderSquadPlayers(ctx);

    // 绘制位置筛选按钮
    this.filterButtons.forEach(btn => btn.render(ctx));

    // 绘制球员列表
    this.renderPlayerList(ctx);

    // 绘制球员数量
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText(`当前球员人数: ${this.currentPlayerCount}/${this.maxPlayers}(+3)`, 20, SCREEN.HEIGHT - 120);

    // 绘制底部按钮
    this.backButton.render(ctx);
    this.increaseButton.render(ctx);
    this.saveButton.render(ctx);
  }

  /**
   * 渲染球场
   */
  renderField(ctx) {
    const fieldX = 20;
    const fieldY = 360;
    const fieldWidth = SCREEN.WIDTH - 40;
    const fieldHeight = 400;

    ctx.fillStyle = '#1a4d2e';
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
   * 渲染阵容球员
   */
  renderSquadPlayers(ctx) {
    // 根据阵型渲染球员位置
    const formation = this.getFormationPositions();
    const fieldX = 20;
    const fieldY = 360;
    const fieldWidth = SCREEN.WIDTH - 40;
    const fieldHeight = 400;

    formation.forEach((pos, index) => {
      const player = this.squadPlayers[index];
      const x = fieldX + pos.x * fieldWidth - 30;
      const y = fieldY + pos.y * fieldHeight - 40;

      if (player) {
        // 绘制球员卡片
        ctx.fillStyle = COLORS.PRIMARY_GOLD;
        roundRect(ctx, x, y, 60, 80, 8);
        ctx.fill();

        ctx.fillStyle = COLORS.TEXT_WHITE;
        ctx.font = `bold ${16}px ${FONTS.NUMBER}`;
        ctx.textAlign = 'center';
        ctx.fillText(player.rating, x + 30, y + 30);

        ctx.font = `${10}px ${FONTS.BODY}`;
        ctx.fillText(player.position, x + 30, y + 50);

        // 简化名字
        const nameParts = player.name.split(' ');
        const displayName = nameParts[nameParts.length - 1].substring(0, 4);
        ctx.fillText(displayName, x + 30, y + 70);
      } else {
        // 空位
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        roundRect(ctx, x, y, 60, 80, 8);
        ctx.fill();

        ctx.fillStyle = COLORS.TEXT_WHITE;
        ctx.font = `${24}px ${FONTS.BODY}`;
        ctx.textAlign = 'center';
        ctx.fillText('+', x + 30, y + 50);
      }
    });
  }

  /**
   * 获取阵型位置
   */
  getFormationPositions() {
    const formations = {
      '5-4-1': [
        { x: 0.5, y: 0.9 }, // GK
        { x: 0.1, y: 0.68 }, { x: 0.28, y: 0.72 }, { x: 0.5, y: 0.74 }, { x: 0.72, y: 0.72 }, { x: 0.9, y: 0.68 }, // 5后卫
        { x: 0.2, y: 0.45 }, { x: 0.4, y: 0.48 }, { x: 0.6, y: 0.48 }, { x: 0.8, y: 0.45 }, // 4中场
        { x: 0.5, y: 0.2 } // 1前锋
      ],
      '4-4-2': [
        { x: 0.5, y: 0.9 }, // GK
        { x: 0.15, y: 0.7 }, { x: 0.35, y: 0.75 }, { x: 0.65, y: 0.75 }, { x: 0.85, y: 0.7 }, // 4后卫
        { x: 0.15, y: 0.45 }, { x: 0.38, y: 0.5 }, { x: 0.62, y: 0.5 }, { x: 0.85, y: 0.45 }, // 4中场
        { x: 0.35, y: 0.2 }, { x: 0.65, y: 0.2 } // 2前锋
      ],
      '3-5-2': [
        { x: 0.5, y: 0.9 }, // GK
        { x: 0.25, y: 0.7 }, { x: 0.5, y: 0.75 }, { x: 0.75, y: 0.7 }, // 3后卫
        { x: 0.1, y: 0.48 }, { x: 0.3, y: 0.5 }, { x: 0.5, y: 0.52 }, { x: 0.7, y: 0.5 }, { x: 0.9, y: 0.48 }, // 5中场
        { x: 0.35, y: 0.2 }, { x: 0.65, y: 0.2 } // 2前锋
      ],
      '4-3-3': [
        { x: 0.5, y: 0.9 }, // GK
        { x: 0.15, y: 0.7 }, { x: 0.35, y: 0.75 }, { x: 0.65, y: 0.75 }, { x: 0.85, y: 0.7 }, // 4后卫
        { x: 0.2, y: 0.48 }, { x: 0.5, y: 0.5 }, { x: 0.8, y: 0.48 }, // 3中场
        { x: 0.15, y: 0.22 }, { x: 0.5, y: 0.18 }, { x: 0.85, y: 0.22 } // 3前锋
      ],
      '3-4-3': [
        { x: 0.5, y: 0.9 }, // GK
        { x: 0.25, y: 0.7 }, { x: 0.5, y: 0.75 }, { x: 0.75, y: 0.7 }, // 3后卫
        { x: 0.15, y: 0.48 }, { x: 0.38, y: 0.5 }, { x: 0.62, y: 0.5 }, { x: 0.85, y: 0.48 }, // 4中场
        { x: 0.15, y: 0.22 }, { x: 0.5, y: 0.18 }, { x: 0.85, y: 0.22 } // 3前锋
      ]
    };

    return formations[this.currentFormation] || formations['4-3-3'];
  }

  /**
   * 渲染球员列表
   */
  renderPlayerList(ctx) {
    this.playerCards.forEach(card => {
      if (card.y >= SCREEN.HEIGHT - 320 && card.y <= SCREEN.HEIGHT - 150) {
        card.render(ctx);
      }
    });
  }

  /**
   * 渲染教练Tab
   */
  renderCoachTab(ctx) {
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${20}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.fillText('教练列表功能开发中...', SCREEN.WIDTH / 2, SCREEN.HEIGHT / 2);
  }

  /**
   * 切换Tab
   */
  switchTab(tab) {
    this.currentTab = tab;
    this.squadTabButton.bgColor = tab === 'squad' ? '#5D6D7E' : '#34495E';
    this.coachTabButton.bgColor = tab === 'coach' ? '#5D6D7E' : '#34495E';
  }

  /**
   * 显示阵型选择器
   */
  showFormationSelector() {
    // 循环切换阵型
    const currentIndex = this.formations.indexOf(this.currentFormation);
    const nextIndex = (currentIndex + 1) % this.formations.length;
    this.currentFormation = this.formations[nextIndex];
    this.formationButton.setText(this.currentFormation);
  }

  /**
   * 显示战术选择器
   */
  showTacticSelector() {
    // 循环切换战术
    const currentIndex = this.tactics.indexOf(this.currentTactic);
    const nextIndex = (currentIndex + 1) % this.tactics.length;
    this.currentTactic = this.tactics[nextIndex];
    this.tacticButton.setText(this.currentTactic);
  }

  /**
   * 按位置筛选
   */
  filterByPosition(filter) {
    this.currentFilter = filter;

    // 更新按钮状态
    this.filterButtons.forEach((btn, index) => {
      btn.bgColor = this.positionFilters[index] === filter ? '#E74C3C' : '#8B0000';
    });

    // 重新创建球员卡片
    this.createPlayerCards();
  }

  /**
   * 球员卡片点击 - 一键填充功能
   */
  onPlayerCardClick(player) {
    console.log('Player card clicked:', player);

    // 自动填充：找到第一个空位并填充该球员
    const emptyIndex = this.squadPlayers.findIndex(p => p === null);

    if (emptyIndex !== -1) {
      this.squadPlayers[emptyIndex] = player;

      // 从替补席移除该球员
      const benchIndex = this.benchPlayers.indexOf(player);
      if (benchIndex !== -1) {
        this.benchPlayers.splice(benchIndex, 1);
      }

      this.emit(EVENTS.NOTIFICATION, {
        message: `${player.name} 已加入首发阵容`,
        type: NOTIFICATION_TYPES.SUCCESS
      });
    } else {
      this.emit(EVENTS.NOTIFICATION, {
        message: '首发阵容已满，请先移除球员',
        type: NOTIFICATION_TYPES.WARNING
      });
    }
  }

  /**
   * 充值按钮
   */
  onRecharge() {
    this.emit(EVENTS.NOTIFICATION, {
      message: '充值功能开发中',
      type: NOTIFICATION_TYPES.INFO
    });
  }

  /**
   * 返回按钮
   */
  onBack() {
    this.emit(EVENTS.SCENE_CHANGE, 'main_home');
  }

  /**
   * 提升人数按钮
   */
  onIncreasePlayers() {
    if (this.maxPlayers < 100) {
      this.maxPlayers += 5;
      this.emit(EVENTS.NOTIFICATION, {
        message: `球队容量提升至 ${this.maxPlayers} 人`,
        type: NOTIFICATION_TYPES.SUCCESS
      });
    } else {
      this.emit(EVENTS.NOTIFICATION, {
        message: '已达到最大容量',
        type: NOTIFICATION_TYPES.WARNING
      });
    }
  }

  /**
   * 保存阵容按钮
   */
  onSaveSquad() {
    const squadData = dataManager.getSquadData();
    squadData.starters = this.squadPlayers;
    squadData.bench = this.benchPlayers;
    squadData.formation = this.currentFormation;
    squadData.tactic = this.currentTactic;
    dataManager.saveSquadData();
    dataManager.updateTeamPower();

    this.emit(EVENTS.NOTIFICATION, {
      message: '阵容保存成功！',
      type: NOTIFICATION_TYPES.SUCCESS
    });
  }
}

export default NewSquadScene;
