/**
 * 登录场景
 * 显示游戏标题、服务器选择和开始游戏按钮
 * 使用模板渲染器渲染
 */

import { EVENTS } from '../utils/Constants.js';
import dataManager from '../managers/DataManager.js';
import { generateServers, getRecommendedServer } from '../data/servers.js';
import templateRenderer from '../core/TemplateRenderer.js';

class LoginScene {
  constructor() {
    this.name = 'login';
    this.servers = [];
    this.currentServer = null;
    this.soundEnabled = true;
    this.data = {};
  }

  /**
   * 初始化场景
   */
  init() {
    // 生成服务器列表
    this.servers = generateServers(1447);

    // 加载上次选择的服务器
    this.loadLastServer();

    // 加载音效设置
    const settings = dataManager.getSettings();
    this.soundEnabled = settings.soundEnabled !== false;

    // 初始化数据
    this.updateData();
  }

  /**
   * 加载上次选择的服务器
   */
  loadLastServer() {
    const userData = dataManager.getUserData();

    if (userData.lastServerId) {
      // 加载上次的服务器
      this.currentServer = this.servers.find(s => s.id === userData.lastServerId);
    }

    if (!this.currentServer) {
      // 选择推荐服务器（最新的）
      this.currentServer = getRecommendedServer(this.servers);
    }
  }

  /**
   * 更新数据（用于模板绑定）
   */
  updateData() {
    this.data = {
      currentServer: this.currentServer,
      soundEnabled: this.soundEnabled
    };
  }

  /**
   * 获取场景数据（供模板使用）
   */
  getData() {
    return this.data;
  }

  /**
   * 进入场景
   */
  enter() {
    console.log('Entering LoginScene');
    this.updateData();
  }

  /**
   * 退出场景
   */
  exit() {
    console.log('Exiting LoginScene');
  }

  /**
   * 更新场景逻辑
   * @param {number} deltaTime - 距离上一帧的时间（毫秒）
   */
  update(deltaTime) {
    // 模板驱动模式下，更新逻辑由小程序框架处理
    // 这里可以添加需要每帧更新的逻辑（如动画）
  }

  /**
   * 渲染场景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  render(ctx) {
    // 使用模板渲染器渲染登录场景
    templateRenderer.renderLoginScene(ctx, this.data);
  }

  /**
   * 处理触摸开始
   * @param {Object} touch - 触摸对象
   */
  onTouchStart(touch) {
    // 记录触摸开始位置
    this.touchStartPos = { x: touch.x, y: touch.y };
  }

  /**
   * 处理触摸移动
   * @param {Object} touch - 触摸对象
   */
  onTouchMove(touch) {
    // 模板驱动模式下，触摸事件由小程序框架处理
  }

  /**
   * 处理触摸结束
   * @param {Object} touch - 触摸对象
   */
  onTouchEnd(touch) {
    if (!this.touchStartPos) return;

    // 检查是否在同一位置（点击而非滑动）
    const dx = Math.abs(touch.x - this.touchStartPos.x);
    const dy = Math.abs(touch.y - this.touchStartPos.y);

    if (dx < 10 && dy < 10) {
      this.handleClick(touch.x, touch.y);
    }

    this.touchStartPos = null;
  }

  /**
   * 处理点击事件
   * @param {number} x - 点击 X 坐标
   * @param {number} y - 点击 Y 坐标
   */
  handleClick(x, y) {
    const rpx = (val) => val * (templateRenderer.rpxRatio || 1);
    const SCREEN_WIDTH = templateRenderer.SCREEN_WIDTH || 750;
    const SCREEN_HEIGHT = templateRenderer.SCREEN_HEIGHT || 1334;

    // 导入 SCREEN 常量
    const { SCREEN } = require('../utils/Constants.js');

    // 选服按钮区域
    const btnSecondaryWidth = rpx(280);
    const btnSecondaryHeight = rpx(100);
    const btnSecondaryX = SCREEN.WIDTH / 2 - rpx(20) - btnSecondaryWidth;
    const btnSecondaryY = SCREEN.HEIGHT - rpx(200);

    if (this.isInRect(x, y, btnSecondaryX, btnSecondaryY, btnSecondaryWidth, btnSecondaryHeight)) {
      this.onSelectServer();
      return;
    }

    // 开始比赛按钮区域
    const btnPrimaryWidth = rpx(480);
    const btnPrimaryHeight = rpx(120);
    const btnPrimaryX = SCREEN.WIDTH / 2 + rpx(20);
    const btnPrimaryY = SCREEN.HEIGHT - rpx(200);

    if (this.isInRect(x, y, btnPrimaryX, btnPrimaryY, btnPrimaryWidth, btnPrimaryHeight)) {
      this.onStartGame();
      return;
    }

    // 右上角按钮
    const iconBtnX = SCREEN.WIDTH - rpx(20) - rpx(100);
    const iconBtnSize = rpx(100);
    const iconBtnGap = rpx(20);

    // 公告按钮
    if (this.isInRect(x, y, iconBtnX, rpx(100), iconBtnSize, iconBtnSize)) {
      this.showAnnouncement();
      return;
    }

    // 音效按钮
    if (this.isInRect(x, y, iconBtnX, rpx(100) + iconBtnSize + iconBtnGap, iconBtnSize, iconBtnSize)) {
      this.toggleSound();
      return;
    }

    // 设置按钮
    if (this.isInRect(x, y, iconBtnX, rpx(100) + (iconBtnSize + iconBtnGap) * 2, iconBtnSize, iconBtnSize)) {
      this.showSettings();
      return;
    }
  }

  /**
   * 检查点是否在矩形内
   * @param {number} x - 点 X 坐标
   * @param {number} y - 点 Y 坐标
   * @param {number} rectX - 矩形 X 坐标
   * @param {number} rectY - 矩形 Y 坐标
   * @param {number} rectW - 矩形宽度
   * @param {number} rectH - 矩形高度
   * @returns {boolean} 是否在矩形内
   */
  isInRect(x, y, rectX, rectY, rectW, rectH) {
    return x >= rectX && x <= rectX + rectW && y >= rectY && y <= rectY + rectH;
  }

  /**
   * 选择服务器按钮点击
   */
  onSelectServer() {
    console.log('Select server clicked');
    // 触发场景切换事件
    if (this.onSceneChange) {
      this.onSceneChange('server_select');
    }
  }

  /**
   * 开始游戏按钮点击
   */
  onStartGame() {
    console.log('Start game clicked');

    // 保存选择的服务器
    const userData = dataManager.getUserData();
    userData.lastServerId = this.currentServer.id;
    dataManager.saveUserData();

    // 检查是否是第一次在该服务器游玩
    const serverData = this.getServerData(this.currentServer.id);

    if (!serverData || !serverData.teamName) {
      // 第一次游玩，跳转到队名定义页面
      if (this.onSceneChange) {
        this.onSceneChange('team_name');
      }
    } else {
      // 不是第一次，直接进入主页
      if (this.onSceneChange) {
        this.onSceneChange('main_home');
      }
    }
  }

  /**
   * 获取服务器数据
   * @param {number} serverId - 服务器ID
   * @returns {Object} 服务器数据
   */
  getServerData(serverId) {
    const userData = dataManager.getUserData();
    if (!userData.servers) {
      userData.servers = {};
    }
    return userData.servers[serverId];
  }

  /**
   * 显示公告
   */
  showAnnouncement() {
    console.log('Show announcement');
    // 触发场景切换事件
    if (this.onSceneChange) {
      this.onSceneChange('announcement');
    }
  }

  /**
   * 切换音效
   */
  toggleSound() {
    const settings = dataManager.getSettings();
    settings.soundEnabled = !settings.soundEnabled;
    dataManager.updateSettings(settings);

    this.soundEnabled = settings.soundEnabled;
    this.updateData();

    console.log('Sound toggled:', this.soundEnabled);
  }

  /**
   * 显示设置
   */
  showSettings() {
    console.log('Show settings');
    // 可以添加设置弹窗或跳转到设置页面
  }

  /**
   * 设置场景切换回调
   * @param {Function} callback - 场景切换回调函数
   */
  setSceneChangeCallback(callback) {
    this.onSceneChange = callback;
  }
}

export default LoginScene;
