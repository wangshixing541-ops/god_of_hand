/**
 * 服务器选择场景
 * 显示服务器列表，支持分组和筛选
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, EVENTS } from '../utils/Constants.js';
import { roundRect, isPointInRect } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';
import {
  generateServers,
  SERVER_STATUS,
  SERVER_STATUS_NAMES,
  SERVER_STATUS_COLORS
} from '../data/servers.js';

class ServerSelectScene extends Scene {
  constructor() {
    super('server_select');
    this.servers = [];
    this.myServers = []; // 我玩过的服务器
    this.selectedServer = null;
    this.currentTab = 'recommended'; // recommended, my, range
    this.currentRange = 0; // 当前选择的范围索引
    this.scrollOffset = 0;
    this.maxScroll = 0;

    this.closeButton = null;
    this.tabButtons = [];
    this.rangeButtons = [];
    this.serverButtons = [];
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 生成服务器列表
    this.servers = generateServers(1447);

    // 加载我的服务器
    this.loadMyServers();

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

    // 创建标签页按钮
    this.createTabButtons();

    // 创建范围按钮
    this.createRangeButtons();

    this.addTouchHandler(this.closeButton);
    this.tabButtons.forEach(btn => this.addTouchHandler(btn));
    this.rangeButtons.forEach(btn => this.addTouchHandler(btn));
  }

  /**
   * 加载我的服务器
   */
  loadMyServers() {
    const userData = dataManager.getUserData();
    if (userData.servers) {
      const serverIds = Object.keys(userData.servers).map(id => parseInt(id));
      this.myServers = this.servers.filter(s => serverIds.includes(s.id));
    }
  }

  /**
   * 创建标签页按钮
   */
  createTabButtons() {
    const tabs = [
      { id: 'recommended', label: '推荐服务器' },
      { id: 'my', label: '我的服务器' }
    ];

    const buttonWidth = 140;
    const startX = 50;
    const y = 90;

    tabs.forEach((tab, index) => {
      const button = new Button({
        x: startX + index * (buttonWidth + 10),
        y: y,
        width: buttonWidth,
        height: 44,
        text: tab.label,
        bgColor: this.currentTab === tab.id ? COLORS.PRIMARY_GOLD : COLORS.BTN_DARK,
        fontSize: 16,
        onClick: () => this.switchTab(tab.id)
      });

      this.tabButtons.push(button);
    });
  }

  /**
   * 创建范围按钮
   */
  createRangeButtons() {
    const ranges = [
      '1-100服', '101-200服', '201-300服', '301-400服', '401-500服',
      '501-600服', '601-700服', '701-800服', '801-900服', '901-1000服',
      '1001-1100服', '1101-1200服', '1201-1300服', '1301-1400服', '1401-1500服'
    ];

    const buttonWidth = 120;
    const buttonHeight = 44;
    const startX = 20;
    const startY = 160;
    const spacing = 10;

    ranges.forEach((range, index) => {
      const button = new Button({
        x: startX,
        y: startY + index * (buttonHeight + spacing),
        width: buttonWidth,
        height: buttonHeight,
        text: range,
        bgColor: COLORS.BTN_DARK,
        fontSize: 14,
        onClick: () => this.selectRange(index)
      });

      this.rangeButtons.push(button);
    });
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    this.updateServerList();
  }

  /**
   * 切换标签页
   * @param {string} tabId - 标签页ID
   */
  switchTab(tabId) {
    this.currentTab = tabId;

    // 更新标签按钮样式
    this.tabButtons.forEach((btn, index) => {
      const tabs = ['recommended', 'my'];
      btn.bgColor = tabs[index] === tabId ? COLORS.PRIMARY_GOLD : COLORS.BTN_DARK;
    });

    this.updateServerList();
  }

  /**
   * 选择范围
   * @param {number} rangeIndex - 范围索引
   */
  selectRange(rangeIndex) {
    this.currentRange = rangeIndex;
    this.updateServerList();
  }

  /**
   * 更新服务器列表
   */
  updateServerList() {
    // 清空现有服务器按钮
    this.serverButtons.forEach(btn => this.removeTouchHandler(btn));
    this.serverButtons = [];

    let displayServers = [];

    if (this.currentTab === 'recommended') {
      // 推荐服务器：显示最新的服务器
      displayServers = this.servers.slice(-20).reverse();
    } else if (this.currentTab === 'my') {
      // 我的服务器
      displayServers = this.myServers;
    }

    // 创建服务器按钮
    const buttonWidth = 280;
    const buttonHeight = 50;
    const startX = SCREEN.WIDTH / 2 + 20;
    const startY = 160;
    const spacing = 10;

    displayServers.forEach((server, index) => {
      const button = new Button({
        x: startX,
        y: startY + index * (buttonHeight + spacing) - this.scrollOffset,
        width: buttonWidth,
        height: buttonHeight,
        text: server.name,
        bgColor: COLORS.BTN_DARK,
        fontSize: 16,
        onClick: () => this.selectServer(server)
      });

      this.serverButtons.push(button);
      this.addTouchHandler(button);
    });

    // 计算最大滚动距离
    this.maxScroll = Math.max(0, displayServers.length * (buttonHeight + spacing) - 400);
  }

  /**
   * 选择服务器
   * @param {Object} server - 服务器对象
   */
  selectServer(server) {
    // 检查服务器状态
    if (server.status === SERVER_STATUS.MAINTENANCE) {
      this.emit(EVENTS.NOTIFICATION, {
        message: '该服务器正在维护中',
        type: 'warning'
      });
      return;
    }

    if (server.status === SERVER_STATUS.PREVIEW) {
      this.emit(EVENTS.NOTIFICATION, {
        message: '该服务器尚未开放',
        type: 'warning'
      });
      return;
    }

    this.selectedServer = server;

    // 保存选择并返回登录页
    const userData = dataManager.getUserData();
    userData.lastServerId = server.id;
    dataManager.saveUserData();

    this.emit(EVENTS.NOTIFICATION, {
      message: `已选择 ${server.name}`,
      type: 'success'
    });

    // 返回登录页
    this.onClose();
  }

  /**
   * 渲染场景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    if (!this.visible) return;

    ctx.save();

    // 绘制半透明背景遮罩
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 绘制主面板
    this.renderMainPanel(ctx);

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${24}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('选择服务器', SCREEN.WIDTH / 2, 50);

    // 绘制标签页按钮
    this.tabButtons.forEach(btn => btn.render(ctx));

    // 绘制左侧范围列表（仅在推荐服务器时显示）
    if (this.currentTab === 'recommended') {
      this.renderRangeList(ctx);
    }

    // 绘制右侧服务器列表
    this.renderServerList(ctx);

    // 绘制状态图例
    this.renderLegend(ctx);

    // 绘制关闭按钮
    this.closeButton.render(ctx);

    ctx.restore();
  }

  /**
   * 渲染主面板
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderMainPanel(ctx) {
    const panelX = 20;
    const panelY = 80;
    const panelWidth = SCREEN.WIDTH - 40;
    const panelHeight = SCREEN.HEIGHT - 160;

    ctx.fillStyle = '#2a3f5f';
    roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 12);
    ctx.fill();

    // 绘制边框
    ctx.strokeStyle = COLORS.PRIMARY_GOLD;
    ctx.lineWidth = 2;
    roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 12);
    ctx.stroke();
  }

  /**
   * 渲染范围列表
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderRangeList(ctx) {
    // 绘制范围列表背景
    const listX = 30;
    const listY = 150;
    const listWidth = 140;
    const listHeight = SCREEN.HEIGHT - 240;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    roundRect(ctx, listX, listY, listWidth, listHeight, 8);
    ctx.fill();

    // 绘制范围按钮（只显示可见的）
    const visibleButtons = this.rangeButtons.slice(0, 8);
    visibleButtons.forEach(btn => btn.render(ctx));
  }

  /**
   * 渲染服务器列表
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderServerList(ctx) {
    const listX = SCREEN.WIDTH / 2 + 10;
    const listY = 150;
    const listWidth = SCREEN.WIDTH / 2 - 30;
    const listHeight = SCREEN.HEIGHT - 280;

    // 绘制列表背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    roundRect(ctx, listX, listY, listWidth, listHeight, 8);
    ctx.fill();

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';

    if (this.currentTab === 'my') {
      ctx.fillText('我的服务器', listX + listWidth / 2, listY - 10);
    } else {
      ctx.fillText('新服务器', listX + listWidth / 2, listY - 10);
    }

    // 设置裁剪区域
    ctx.save();
    ctx.beginPath();
    ctx.rect(listX, listY, listWidth, listHeight);
    ctx.clip();

    // 绘制服务器按钮
    this.serverButtons.forEach((btn, index) => {
      if (btn.y >= listY - 60 && btn.y <= listY + listHeight) {
        // 获取对应的服务器
        let server;
        if (this.currentTab === 'recommended') {
          const displayServers = this.servers.slice(-20).reverse();
          server = displayServers[index];
        } else {
          server = this.myServers[index];
        }

        // 绘制按钮
        btn.render(ctx);

        // 绘制状态指示点
        if (server) {
          const dotX = btn.x + 20;
          const dotY = btn.y + btn.height / 2;
          ctx.fillStyle = SERVER_STATUS_COLORS[server.status];
          ctx.beginPath();
          ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
          ctx.fill();

          // 如果是新服，显示NEW标签
          if (server.status === SERVER_STATUS.NEW) {
            ctx.fillStyle = COLORS.PRIMARY_GOLD;
            ctx.font = `bold ${12}px ${FONTS.BODY}`;
            ctx.textAlign = 'right';
            ctx.fillText('NEW', btn.x + btn.width - 10, btn.y + 20);
          }
        }
      }
    });

    ctx.restore();
  }

  /**
   * 渲染状态图例
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderLegend(ctx) {
    const legendY = SCREEN.HEIGHT - 100;
    const legendItems = [
      { status: SERVER_STATUS.NEW, label: '新开' },
      { status: SERVER_STATUS.HOT, label: '火爆' },
      { status: SERVER_STATUS.MAINTENANCE, label: '维护' },
      { status: SERVER_STATUS.PREVIEW, label: '预告' }
    ];

    const itemWidth = SCREEN.WIDTH / legendItems.length;

    legendItems.forEach((item, index) => {
      const x = index * itemWidth + itemWidth / 2;

      // 绘制状态点
      ctx.fillStyle = SERVER_STATUS_COLORS[item.status];
      ctx.beginPath();
      ctx.arc(x - 30, legendY, 8, 0, Math.PI * 2);
      ctx.fill();

      // 绘制文字
      ctx.fillStyle = COLORS.TEXT_WHITE;
      ctx.font = `${14}px ${FONTS.BODY}`;
      ctx.textAlign = 'left';
      ctx.fillText(item.label, x - 15, legendY + 5);
    });
  }

  /**
   * 关闭按钮点击
   */
  onClose() {
    this.emit(EVENTS.SCENE_CHANGE, 'login');
  }
}

export default ServerSelectScene;
