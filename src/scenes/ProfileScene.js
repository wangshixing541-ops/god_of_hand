/**
 * 个人中心场景
 * 显示玩家统计数据和设置
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, SCENES } from '../utils/Constants.js';
import { formatNumber, roundRect } from '../utils/Utils.js';
import dataManager from '../managers/DataManager.js';

class ProfileScene extends Scene {
  constructor() {
    super('profile');
    this.navButtons = [];
  }

  init() {
    super.init();
    this.createNavButtons();
    this.navButtons.forEach(btn => this.addTouchHandler(btn));
  }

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
        bgColor: item.id === 'profile' ? COLORS.BTN_PRIMARY : COLORS.BTN_DARK,
        fontSize: 14,
        onClick: () => this.onNavClick(item.scene)
      });
      this.navButtons.push(button);
    });
  }

  render(ctx) {
    if (!this.visible) return;

    ctx.save();
    ctx.fillStyle = COLORS.BG_DARK;
    ctx.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

    // 标题
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${20}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('Profile Center', SCREEN.WIDTH / 2, 40);

    // 获取数据
    const userData = dataManager.getUserData();
    const gameData = dataManager.getGameData();
    const statistics = dataManager.getStatistics();

    // 绘制个人信息卡片
    const cardX = 20;
    const cardY = 80;
    const cardWidth = SCREEN.WIDTH - 40;
    const cardHeight = 200;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    roundRect(ctx, cardX, cardY, cardWidth, cardHeight, 12);
    ctx.fill();

    // 玩家信息
    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${18}px ${FONTS.BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText(`玩家: ${userData.nickname}`, cardX + 20, cardY + 40);
    ctx.fillText(`等级: ${userData.level}`, cardX + 20, cardY + 70);
    ctx.fillText(`金币: ${formatNumber(userData.gold)}`, cardX + 20, cardY + 100);
    ctx.fillText(`战力: ${gameData.power}`, cardX + 20, cardY + 130);
    ctx.fillText(`球队: ${gameData.teamName}`, cardX + 20, cardY + 160);

    // 绘制统计数据卡片
    const statsY = cardY + cardHeight + 20;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    roundRect(ctx, cardX, statsY, cardWidth, 150, 12);
    ctx.fill();

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.fillText('统计数据', cardX + 20, statsY + 30);

    ctx.font = `${14}px ${FONTS.BODY}`;
    ctx.fillText(`总比赛: ${statistics.totalMatches}`, cardX + 20, statsY + 60);
    ctx.fillText(`胜场: ${statistics.totalWins}`, cardX + 20, statsY + 85);
    ctx.fillText(`进球: ${statistics.totalGoals}`, cardX + 20, statsY + 110);

    const winRate = statistics.totalMatches > 0
      ? ((statistics.totalWins / statistics.totalMatches) * 100).toFixed(1)
      : 0;
    ctx.fillText(`胜率: ${winRate}%`, cardX + 20, statsY + 135);

    // 导航栏
    this.navButtons.forEach(btn => btn.render(ctx));
    ctx.restore();
  }

  onNavClick(scene) {
    if (scene !== SCENES.PROFILE) {
      this.emit('scene_change', scene);
    }
  }
}

export default ProfileScene;
