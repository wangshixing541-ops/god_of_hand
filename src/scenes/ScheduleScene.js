/**
 * 赛程表场景
 * 显示赛季赛程和积分榜
 */

import Scene from '../core/Scene.js';
import Button from '../components/Button.js';
import { COLORS, FONTS, SCREEN, SCENES } from '../utils/Constants.js';

class ScheduleScene extends Scene {
  constructor() {
    super('schedule');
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
        bgColor: item.id === 'schedule' ? COLORS.BTN_PRIMARY : COLORS.BTN_DARK,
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

    ctx.fillStyle = COLORS.TEXT_WHITE;
    ctx.font = `bold ${20}px ${FONTS.TITLE}`;
    ctx.textAlign = 'center';
    ctx.fillText('Season Schedule', SCREEN.WIDTH / 2, 40);

    ctx.font = `${16}px ${FONTS.BODY}`;
    ctx.fillText('赛季功能开发中...', SCREEN.WIDTH / 2, SCREEN.HEIGHT / 2);

    this.navButtons.forEach(btn => btn.render(ctx));
    ctx.restore();
  }

  onNavClick(scene) {
    if (scene !== SCENES.SCHEDULE) {
      this.emit('scene_change', scene);
    }
  }
}

export default ScheduleScene;
