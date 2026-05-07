/**
 * 比赛场景
 * 显示比赛过程和结果
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, SCENES, EVENTS, NOTIFICATION_TYPES } from '../utils/Constants.js';
import { roundRect } from '../utils/Utils.js';
import matchManager from '../managers/MatchManager.js';
import dataManager from '../managers/DataManager.js';

class MatchScene extends Scene {
  constructor() {
    super('match');
    this.matchStarted = false;
    this.matchEnded = false;
    this.matchResult = null;
    this.battleLog = [];
    this.simulationProgress = 0;
    this.backButton = null;
  }

  /**
   * 初始化场景
   */
  init() {
    super.init();

    // 创建返回按钮
    this.backButton = new Button({
      x: SCREEN.WIDTH / 2 - 80,
      y: SCREEN.HEIGHT - 100,
      width: 160,
      height: 44,
      text: 'Back to Home',
      bgColor: COLORS.BTN_PRIMARY,
      onClick: () => this.onBackToHome(),
      visible: false
    });

    this.addTouchHandler(this.backButton);
  }

  /**
   * 进入场景
   */
  enter() {
    super.enter();
    this.matchStarted = false;
    this.matchEnded = false;
    this.matchResult = null;
    this.battleLog = [];
    this.simulationProgress = 0;
    this.backButton.setVisible(false);

    // 延迟开始比赛模拟
    setTimeout(() => {
      this.startMatchSimulation();
    }, 1000);
  }

  /**
   * 开始比赛模拟
   */
  startMatchSimulation() {
    this.matchStarted = true;

    // 模拟比赛（3秒动画）
    const simulationDuration = 3000;
    const startTime = Date.now();

    const simulate = () => {
      const elapsed = Date.now() - startTime;
      this.simulationProgress = Math.min(elapsed / simulationDuration, 1);

      if (this.simulationProgress < 1) {
        requestAnimationFrame(simulate);
      } else {
        this.endMatch();
      }
    };

    simulate();
  }

  /**
   * 结束比赛
   */
  endMatch() {
    // 获取比赛结果
    this.matchResult = matchManager.simulateMatch();
    this.battleLog = this.matchResult.events;
    this.matchEnded = true;
    this.backButton.setVisible(true);

    // 显示结果通知
    const resultText = this.matchResult.result === 'win' ? '胜利！' :
                      this.matchResult.result === 'draw' ? '平局' : '失败';

    this.emit(EVENTS.NOTIFICATION, {
      message: `比赛结束：${resultText}`,
      type: this.matchResult.result === 'win' ? NOTIFICATION_TYPES.SUCCESS : NOTIFICATION_TYPES.INFO
    });
  }

  /**
   * 更新场景
   * @param {number} deltaTime - 时间差
   */
  update(deltaTime) {
    super.update(deltaTime);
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

    if (!this.matchStarted) {
      this.renderLoading(ctx);
    } else if (!this.matchEnded) {
      this.renderSimulation(ctx);
    } else {
      this.renderResult(ctx);
    }

    // 绘制返回按钮
    this.backButton.render(ctx);

    ctx.restore();
  }

  /**
   * 渲染加载中
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderLoading(ctx) {
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${20}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.fillText('准备比赛中...', SCREEN.WIDTH / 2, SCREEN.HEIGHT / 2);
  }

  /**
   * 渲染比赛模拟
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderSimulation(ctx) {
    const match = matchManager.getCurrentMatch();

    // 绘制VS界面
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${24}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('Auto-Match', SCREEN.WIDTH / 2, 60);

    // 绘制我方
    ctx.fillStyle = COLORS.TEXT_GOLD;
    ctx.font = `${18}px ${FONTS.BODY}`;
    ctx.fillText('Your Team', SCREEN.WIDTH / 4, 150);

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${32}px ${FONTS.NUMBER}`;
    ctx.fillText(match.playerPower, SCREEN.WIDTH / 4, 200);

    // 绘制VS
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${40}px ${FONTS.TITLE}`;
    ctx.fillText('VS', SCREEN.WIDTH / 2, 200);

    // 绘制对手
    ctx.fillStyle = COLORS.TEXT_GOLD;
    ctx.font = `${18}px ${FONTS.BODY}`;
    ctx.fillText(match.opponentName, SCREEN.WIDTH * 3 / 4, 150);

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${32}px ${FONTS.NUMBER}`;
    ctx.fillText(match.opponentPower, SCREEN.WIDTH * 3 / 4, 200);

    // 绘制进度条
    const barWidth = SCREEN.WIDTH - 80;
    const barHeight = 20;
    const barX = 40;
    const barY = SCREEN.HEIGHT / 2;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    roundRect(ctx, barX, barY, barWidth, barHeight, 10);
    ctx.fill();

    ctx.fillStyle = COLORS.BTN_PRIMARY;
    roundRect(ctx, barX, barY, barWidth * this.simulationProgress, barHeight, 10);
    ctx.fill();

    // 绘制进度文字
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.textAlign = 'center';
    ctx.fillText('比赛进行中...', SCREEN.WIDTH / 2, barY + 50);
  }

  /**
   * 渲染比赛结果
   * @param {CanvasRenderingContext2D} ctx - Canvas上下文
   */
  renderResult(ctx) {
    const { matchResult } = this;

    // 绘制标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${24}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('Match Result', SCREEN.WIDTH / 2, 60);

    // 绘制比分
    const resultColor = matchResult.result === 'win' ? COLORS.SUCCESS :
                       matchResult.result === 'draw' ? COLORS.WARNING : COLORS.ERROR;

    ctx.fillStyle = resultColor;
    ctx.font = `bold ${48}px ${FONTS.NUMBER}`;
    ctx.fillText(`${matchResult.playerGoals} - ${matchResult.opponentGoals}`, SCREEN.WIDTH / 2, 140);

    // 绘制结果文字
    const resultText = matchResult.result === 'win' ? '胜利！' :
                      matchResult.result === 'draw' ? '平局' : '失败';

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${20}px ${FONTS.BODY}`;
    ctx.fillText(resultText, SCREEN.WIDTH / 2, 180);

    // 绘制奖励
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.fillText(`奖励金币: +${matchResult.rewards.gold}`, SCREEN.WIDTH / 2, 220);
    ctx.fillText(`经验值: +${matchResult.rewards.exp}`, SCREEN.WIDTH / 2, 250);

    // 绘制战报
    ctx.fillStyle = COLORS.TEXT_GRAY;
    ctx.font = `${14}px ${FONTS.BODY}`;
    ctx.fillText('Battle Log:', SCREEN.WIDTH / 2, 300);

    ctx.textAlign = 'left';
    const logStartY = 330;
    const maxLogs = 5;

    this.battleLog.slice(0, maxLogs).forEach((event, index) => {
      const color = event.team === 'player' ? COLORS.SUCCESS : COLORS.ERROR;
      ctx.fillStyle = color;
      ctx.fillText(event.description, 40, logStartY + index * 25);
    });
  }

  /**
   * 返回主页
   */
  onBackToHome() {
    this.emit(EVENTS.SCENE_CHANGE, SCENES.HOME);
  }
}

export default MatchScene;
