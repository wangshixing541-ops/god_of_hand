/**
 * 奖励管理器
 * 负责奖励发放和管理
 */

import { REWARD_TYPES, REWARD_RARITY, getRewardByRank } from '../data/rewards.js';
import dataManager from './DataManager.js';
import playerManager from './PlayerManager.js';
import eventBus from '../core/EventBus.js';
import { EVENTS, NOTIFICATION_TYPES } from '../utils/Constants.js';

class RewardManager {
  constructor() {
    this.pendingRewards = [];  // 待领取奖励
  }

  /**
   * 初始化
   */
  init() {
    console.log('RewardManager initialized');
  }

  /**
   * 发放奖励
   * @param {Array} rewards - 奖励数组
   */
  grantRewards(rewards) {
    if (!Array.isArray(rewards)) {
      rewards = [rewards];
    }

    rewards.forEach(reward => {
      this.grantSingleReward(reward);
    });
  }

  /**
   * 发放单个奖励
   * @param {Object} reward - 奖励对象
   */
  grantSingleReward(reward) {
    const { type, amount, rarity, count } = reward;

    switch (type) {
      case REWARD_TYPES.GOLD:
        this.grantGold(amount);
        break;

      case REWARD_TYPES.PLAYER:
        this.grantPlayer(rarity, count || 1);
        break;

      case REWARD_TYPES.EXP:
        this.grantExp(amount);
        break;

      case REWARD_TYPES.KIT:
        this.grantKit(reward.id);
        break;

      case REWARD_TYPES.TROPHY:
        this.grantTrophy(reward.id);
        break;

      case REWARD_TYPES.BADGE:
        this.grantBadge(reward.id);
        break;

      default:
        console.warn('Unknown reward type:', type);
    }
  }

  /**
   * 发放金币
   * @param {number} amount - 金币数量
   */
  grantGold(amount) {
    dataManager.addGold(amount);
    this.showNotification(`获得金币 +${amount}`, NOTIFICATION_TYPES.SUCCESS);
  }

  /**
   * 发放球员
   * @param {string} rarity - 稀有度
   * @param {number} count - 数量
   */
  grantPlayer(rarity, count = 1) {
    for (let i = 0; i < count; i++) {
      const player = playerManager.generatePlayerByRarity(rarity);

      // 添加到替补席
      const squadData = dataManager.getSquadData();
      squadData.bench.push(player);
      dataManager.saveSquadData();

      this.showNotification(`获得球员: ${player.name} (${player.rating})`, NOTIFICATION_TYPES.SUCCESS);
    }
  }

  /**
   * 发放经验值
   * @param {number} amount - 经验值
   */
  grantExp(amount) {
    const userData = dataManager.getUserData();
    userData.exp += amount;

    // 检查是否升级
    const levelUpExp = this.getExpForNextLevel(userData.level);
    if (userData.exp >= levelUpExp) {
      userData.exp -= levelUpExp;
      userData.level++;
      this.showNotification(`恭喜升级！当前等级: ${userData.level}`, NOTIFICATION_TYPES.SUCCESS);
    }

    dataManager.saveUserData();
    this.showNotification(`获得经验 +${amount}`, NOTIFICATION_TYPES.INFO);
  }

  /**
   * 发放球衣
   * @param {string} kitId - 球衣ID
   */
  grantKit(kitId) {
    // 这里可以扩展库存系统
    this.showNotification(`获得球衣: ${kitId}`, NOTIFICATION_TYPES.SUCCESS);
  }

  /**
   * 发放奖杯
   * @param {string} trophyId - 奖杯ID
   */
  grantTrophy(trophyId) {
    // 这里可以扩展库存系统
    this.showNotification(`获得奖杯: ${trophyId}`, NOTIFICATION_TYPES.SUCCESS);
  }

  /**
   * 发放徽章
   * @param {string} badgeId - 徽章ID
   */
  grantBadge(badgeId) {
    // 这里可以扩展成就系统
    this.showNotification(`获得徽章: ${badgeId}`, NOTIFICATION_TYPES.SUCCESS);
  }

  /**
   * 根据排名发放赛季奖励
   * @param {number} rank - 排名
   */
  grantSeasonRewards(rank) {
    const rewardTier = getRewardByRank(rank);
    if (rewardTier) {
      this.grantRewards(rewardTier.rewards);
      this.showNotification(`赛季结束！排名: ${rank} - ${rewardTier.name}`, NOTIFICATION_TYPES.SUCCESS);
    }
  }

  /**
   * 观看广告获得奖励
   * @param {string} adType - 广告类型
   */
  grantAdReward(adType = 'rewardedVideo') {
    if (adType === 'rewardedVideo') {
      // 激励视频奖励
      this.grantGold(200);

      // 10%概率获得球员
      if (Math.random() < 0.1) {
        this.grantPlayer(REWARD_RARITY.UNCOMMON, 1);
      }
    } else if (adType === 'interstitial') {
      // 插屏广告奖励
      this.grantGold(50);
    }
  }

  /**
   * 获取升级所需经验
   * @param {number} level - 当前等级
   * @returns {number} 所需经验
   */
  getExpForNextLevel(level) {
    return 100 + level * 50;
  }

  /**
   * 显示通知
   * @param {string} message - 消息内容
   * @param {string} type - 通知类型
   */
  showNotification(message, type) {
    eventBus.emit(EVENTS.NOTIFICATION, { message, type });
  }

  /**
   * 添加待领取奖励
   * @param {Object} reward - 奖励对象
   */
  addPendingReward(reward) {
    this.pendingRewards.push(reward);
  }

  /**
   * 领取所有待领取奖励
   */
  claimAllPendingRewards() {
    this.grantRewards(this.pendingRewards);
    this.pendingRewards = [];
  }

  /**
   * 获取待领取奖励
   * @returns {Array} 待领取奖励数组
   */
  getPendingRewards() {
    return this.pendingRewards;
  }
}

// 创建单例
const rewardManager = new RewardManager();

export default rewardManager;
export { RewardManager };
