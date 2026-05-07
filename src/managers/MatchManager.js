/**
 * 比赛管理器
 * 负责比赛模拟和结果计算
 */

import { randomInt } from '../utils/Utils.js';
import { calculateMatchRewards } from '../data/rewards.js';
import dataManager from './DataManager.js';

class MatchManager {
  constructor() {
    this.currentMatch = null;  // 当前比赛
    this.matchHistory = [];    // 比赛历史
  }

  /**
   * 初始化
   */
  init() {
    console.log('MatchManager initialized');
  }

  /**
   * 开始比赛
   * @param {number} opponentPower - 对手战力
   * @param {string} opponentName - 对手名称
   * @returns {Object} 比赛对象
   */
  startMatch(opponentPower, opponentName = '对手') {
    const playerPower = dataManager.getTeamPower();

    this.currentMatch = {
      id: `match_${Date.now()}`,
      playerPower,
      opponentPower,
      opponentName,
      playerGoals: 0,
      opponentGoals: 0,
      events: [],
      startTime: Date.now(),
      endTime: null,
      result: null
    };

    return this.currentMatch;
  }

  /**
   * 模拟比赛
   * @returns {Object} 比赛结果
   */
  simulateMatch() {
    if (!this.currentMatch) {
      throw new Error('No active match');
    }

    const { playerPower, opponentPower } = this.currentMatch;

    // 计算胜率（基于战力差距）
    const powerDiff = playerPower - opponentPower;
    const winProbability = this.calculateWinProbability(powerDiff);

    // 生成比赛事件
    this.generateMatchEvents(winProbability);

    // 确定比赛结果
    const playerGoals = this.currentMatch.playerGoals;
    const opponentGoals = this.currentMatch.opponentGoals;

    let result;
    if (playerGoals > opponentGoals) {
      result = 'win';
    } else if (playerGoals < opponentGoals) {
      result = 'loss';
    } else {
      result = 'draw';
    }

    this.currentMatch.result = result;
    this.currentMatch.endTime = Date.now();

    // 计算奖励
    const rewards = calculateMatchRewards(result, powerDiff);

    // 记录比赛结果
    dataManager.recordMatchResult(result, playerGoals, opponentGoals);

    // 发放奖励
    dataManager.addGold(rewards.gold);

    // 保存到历史
    this.matchHistory.push({ ...this.currentMatch });

    const matchResult = {
      ...this.currentMatch,
      rewards
    };

    this.currentMatch = null;

    return matchResult;
  }

  /**
   * 计算胜率
   * @param {number} powerDiff - 战力差距
   * @returns {number} 胜率 (0-1)
   */
  calculateWinProbability(powerDiff) {
    // 基础胜率50%
    let probability = 0.5;

    // 战力差距影响（每100战力差距影响10%胜率）
    probability += (powerDiff / 1000);

    // 限制在10%-90%之间
    probability = Math.max(0.1, Math.min(0.9, probability));

    return probability;
  }

  /**
   * 生成比赛事件
   * @param {number} winProbability - 胜率
   */
  generateMatchEvents(winProbability) {
    // 生成进球数（0-5球）
    const totalGoals = randomInt(0, 5);

    for (let i = 0; i < totalGoals; i++) {
      const minute = randomInt(1, 90);
      const isPlayerGoal = Math.random() < winProbability;

      if (isPlayerGoal) {
        this.currentMatch.playerGoals++;
        this.currentMatch.events.push({
          minute,
          type: 'goal',
          team: 'player',
          description: `第${minute}分钟，我方进球！`
        });
      } else {
        this.currentMatch.opponentGoals++;
        this.currentMatch.events.push({
          minute,
          type: 'goal',
          team: 'opponent',
          description: `第${minute}分钟，对方进球。`
        });
      }
    }

    // 按时间排序事件
    this.currentMatch.events.sort((a, b) => a.minute - b.minute);
  }

  /**
   * 获取当前比赛
   * @returns {Object} 比赛对象
   */
  getCurrentMatch() {
    return this.currentMatch;
  }

  /**
   * 获取比赛历史
   * @returns {Array} 比赛历史数组
   */
  getMatchHistory() {
    return this.matchHistory;
  }

  /**
   * 生成AI对手
   * @param {number} playerPower - 玩家战力
   * @returns {Object} 对手对象
   */
  generateOpponent(playerPower) {
    // 对手战力在玩家战力的80%-120%之间
    const minPower = Math.floor(playerPower * 0.8);
    const maxPower = Math.floor(playerPower * 1.2);
    const opponentPower = randomInt(minPower, maxPower);

    const teamNames = [
      'Manchester United', 'Liverpool FC', 'Barcelona', 'Real Madrid',
      'Bayern Munich', 'Paris SG', 'AC Milan', 'Juventus',
      'Chelsea FC', 'Arsenal FC', 'Atletico Madrid', 'Borussia Dortmund'
    ];

    const opponentName = teamNames[randomInt(0, teamNames.length - 1)];

    return {
      name: opponentName,
      power: opponentPower
    };
  }
}

// 创建单例
const matchManager = new MatchManager();

export default matchManager;
export { MatchManager };
