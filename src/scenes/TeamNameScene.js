/**
 * 队名定义场景
 * 玩家首次进入服务器时定义球队名称
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, SCENES, EVENTS, NOTIFICATION_TYPES } from '../utils/Constants.js';
import { roundRect } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';
import { generateRandomTeamName, isTeamNameAvailable } from '../data/servers.js';

class TeamNameScene extends Scene {
  constructor() {
    super('team_name');
    this.teamName = '';
    this.inputActive = false;
    this.randomButton = null;
    this.confirmButton = null;
    this.inputBox = null;
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 生成初始随机名称
    this.teamName = generateRandomTeamName();

    // 创建随机名称按钮
    this.randomButton = new Button({
      x: SCREEN.WIDTH / 2 - 120,
      y: SCREEN.HEIGHT / 2 + 60,
      width: 100,
      height: 44,
      text: '随机',
      bgColor: COLORS.BTN_SECONDARY,
      fontSize: 16,
      onClick: () => this.generateRandomName()
    });

    // 创建确认按钮
    this.confirmButton = new Button({
      x: SCREEN.WIDTH / 2 - 120,
      y: SCREEN.HEIGHT / 2 + 120,
      width: 240,
      height: 50,
      text: '注册球队',
      bgColor: COLORS.PRIMARY_GOLD,
      fontSize: 18,
      onClick: () => this.confirmTeamName()
    });

    // 输入框区域
    this.inputBox = {
      x: SCREEN.WIDTH / 2 - 120,
      y: SCREEN.HEIGHT / 2 - 20,
      width: 240,
      height: 50
    };

    this.addTouchHandler(this.randomButton);
    this.addTouchHandler(this.confirmButton);
    this.addTouchHandler({
      onTouchStart: (touch) => this.onInputBoxTouch(touch),
      onTouchEnd: () => {}
    });
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    this.teamName = generateRandomTeamName();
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

    // 绘制主面板
    this.renderMainPanel(ctx);

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${28}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('创建球队', SCREEN.WIDTH / 2, SCREEN.HEIGHT / 2 - 120);

    // 绘制提示文字
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.fillStyle = COLORS.TEXT_GRAY;
    ctx.fillText('请为您的球队起一个响亮的名字', SCREEN.WIDTH / 2, SCREEN.HEIGHT / 2 - 70);

    // 绘制输入框
    this.renderInputBox(ctx);

    // 绘制按钮
    this.randomButton.render(ctx);
    this.confirmButton.render(ctx);

    // 绘制规则说明
    ctx.font = `${12}px ${FONTS.BODY}`;
    ctx.fillStyle = COLORS.TEXT_GRAY;
    ctx.fillText('名称长度2-12个字符，不能与其他玩家重复', SCREEN.WIDTH / 2, SCREEN.HEIGHT / 2 + 200);

    ctx.restore();
  }

  /**
   * 渲染背景
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderBackground(ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN.HEIGHT);
    gradient.addColorStop(0, '#0a1f2e');
    gradient.addColorStop(1, '#1a4d2e');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);
  }

  /**
   * 渲染主面板
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderMainPanel(ctx) {
    const panelX = 40;
    const panelY = SCREEN.HEIGHT / 2 - 180;
    const panelWidth = SCREEN.WIDTH - 80;
    const panelHeight = 400;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 12);
    ctx.fill();

    ctx.strokeStyle = COLORS.PRIMARY_GOLD;
    ctx.lineWidth = 2;
    roundRect(ctx, panelX, panelY, panelWidth, panelHeight, 12);
    ctx.stroke();
  }

  /**
   * 渲染输入框
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderInputBox(ctx) {
    const { x, y, width, height } = this.inputBox;

    // 绘制输入框背景
    ctx.fillStyle = this.inputActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)';
    roundRect(ctx, x, y, width, height, 8);
    ctx.fill();

    // 绘制边框
    ctx.strokeStyle = this.inputActive ? COLORS.PRIMARY_CYAN : COLORS.TEXT_GRAY;
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, width, height, 8);
    ctx.stroke();

    // 绘制文字
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${20}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.teamName || '点击输入', x + width / 2, y + height / 2);

    // 绘制光标（如果激活）
    if (this.inputActive && Math.floor(Date.now() / 500) % 2 === 0) {
      const textWidth = ctx.measureText(this.teamName).width;
      ctx.fillStyle = COLORS.TEXT_WHITE;
      ctx.fillRect(x + width / 2 + textWidth / 2 + 5, y + 15, 2, 20);
    }
  }

  /**
   * 输入框点击
   * @param {Object} touch - 触摸对象
   */
  onInputBoxTouch(touch) {
    const { x, y, width, height } = this.inputBox;

    if (touch.x >= x && touch.x <= x + width &&
        touch.y >= y && touch.y <= y + height) {
      this.inputActive = true;
      this.showKeyboard();
      return true;
    }

    return false;
  }

  /**
   * 显示键盘（调用抖音API）
   */
  showKeyboard() {
    if (typeof tt !== 'undefined' && tt.showKeyboard) {
      tt.showKeyboard({
        defaultValue: this.teamName,
        maxLength: 12,
        confirmType: 'done',
        success: (res) => {
          console.log('Keyboard shown');
        }
      });

      // 监听键盘输入
      tt.onKeyboardInput((res) => {
        this.teamName = res.value;
      });

      // 监听键盘确认
      tt.onKeyboardConfirm(() => {
        this.inputActive = false;
        tt.hideKeyboard();
      });

      // 监听键盘完成
      tt.onKeyboardComplete((res) => {
        this.teamName = res.value;
        this.inputActive = false;
      });
    } else {
      // 开发环境降级方案
      const name = prompt('请输入球队名称（2-12个字符）：', this.teamName);
      if (name) {
        this.teamName = name;
      }
      this.inputActive = false;
    }
  }

  /**
   * 生成随机名称
   */
  generateRandomName() {
    this.teamName = generateRandomTeamName();
    this.emit(EVENTS.NOTIFICATION, {
      message: '已生成随机名称',
      type: NOTIFICATION_TYPES.INFO
    });
  }

  /**
   * 确认球队名称
   */
  confirmTeamName() {
    // 验证名称
    if (!this.teamName || this.teamName.trim().length < 2) {
      this.emit(EVENTS.NOTIFICATION, {
        message: '球队名称至少需要2个字符',
        type: NOTIFICATION_TYPES.ERROR
      });
      return;
    }

    if (this.teamName.length > 12) {
      this.emit(EVENTS.NOTIFICATION, {
        message: '球队名称不能超过12个字符',
        type: NOTIFICATION_TYPES.ERROR
      });
      return;
    }

    // TODO: 检查名称是否重复（需要服务器验证）
    // 这里简化处理，假设名称可用

    // 保存球队名称到当前服务器
    const userData = dataManager.getUserData();
    const serverId = userData.lastServerId;

    if (!userData.servers) {
      userData.servers = {};
    }

    if (!userData.servers[serverId]) {
      userData.servers[serverId] = {};
    }

    userData.servers[serverId].teamName = this.teamName;
    userData.servers[serverId].createdAt = Date.now();

    // 更新游戏数据
    const gameData = dataManager.getGameData();
    gameData.teamName = this.teamName;

    dataManager.saveUserData();
    dataManager.saveGameData();

    this.emit(EVENTS.NOTIFICATION, {
      message: `球队 "${this.teamName}" 创建成功！`,
      type: NOTIFICATION_TYPES.SUCCESS
    });

    // 延迟跳转到主页
    setTimeout(() => {
      this.emit(EVENTS.SCENE_CHANGE, 'main_home');
    }, 1000);
  }
}

export default TeamNameScene;
