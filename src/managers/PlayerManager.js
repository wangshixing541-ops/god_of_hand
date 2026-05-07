/**
 * 球员管理器
 * 负责球员相关的所有操作
 */

import { PLAYER_POOL, getRandomPlayers, filterPlayersByPosition, filterPlayersByRating } from '../data/players.js';
import { REWARD_RARITY } from '../data/rewards.js';
import { randomInt } from '../utils/Utils.js';

class PlayerManager {
  constructor() {
    this.allPlayers = [...PLAYER_POOL];  // 所有球员池
  }

  /**
   * 初始化
   */
  init() {
    console.log('PlayerManager initialized');
  }

  /**
   * 根据稀有度生成随机球员
   * @param {string} rarity - 稀有度
   * @returns {Object} 球员对象
   */
  generatePlayerByRarity(rarity) {
    let minRating, maxRating;

    switch (rarity) {
      case REWARD_RARITY.LEGENDARY:
        minRating = 90;
        maxRating = 99;
        break;
      case REWARD_RARITY.EPIC:
        minRating = 85;
        maxRating = 89;
        break;
      case REWARD_RARITY.RARE:
        minRating = 80;
        maxRating = 84;
        break;
      case REWARD_RARITY.UNCOMMON:
        minRating = 75;
        maxRating = 79;
        break;
      case REWARD_RARITY.COMMON:
      default:
        minRating = 60;
        maxRating = 74;
        break;
    }

    const candidates = filterPlayersByRating(this.allPlayers, minRating, maxRating);
    return candidates[randomInt(0, candidates.length - 1)];
  }

  /**
   * 生成转会市场球员列表
   * @param {number} count - 数量
   * @returns {Array} 球员数组
   */
  generateMarketPlayers(count = 6) {
    return getRandomPlayers(count);
  }

  /**
   * 根据位置筛选球员
   * @param {string} position - 位置
   * @returns {Array} 球员数组
   */
  getPlayersByPosition(position) {
    return filterPlayersByPosition(this.allPlayers, position);
  }

  /**
   * 根据评分筛选球员
   * @param {number} minRating - 最小评分
   * @param {number} maxRating - 最大评分
   * @returns {Array} 球员数组
   */
  getPlayersByRating(minRating, maxRating) {
    return filterPlayersByRating(this.allPlayers, minRating, maxRating);
  }

  /**
   * 获取球员详情
   * @param {number} playerId - 球员ID
   * @returns {Object} 球员对象
   */
  getPlayerById(playerId) {
    return this.allPlayers.find(p => p.id === playerId);
  }
}

// 创建单例
const playerManager = new PlayerManager();

export default playerManager;
export { PlayerManager };
