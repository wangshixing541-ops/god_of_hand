/**
 * 数据管理器
 * 负责管理游戏的所有数据状态
 */

import eventBus from '../core/EventBus.js';
import { EVENTS, GAME_CONFIG } from '../utils/Constants.js';
import {
  saveUserData,
  loadUserData,
  saveGameData,
  loadGameData,
  saveSquadData,
  loadSquadData,
  saveMarketData,
  loadMarketData,
  saveSeasonData,
  loadSeasonData,
  saveSettings,
  loadSettings,
  saveTutorial,
  loadTutorial,
  saveStatistics,
  loadStatistics
} from '../utils/Storage.js';
import { INITIAL_SQUAD } from '../data/players.js';

class DataManager {
  constructor() {
    this.userData = null;      // 用户数据
    this.gameData = null;      // 游戏数据
    this.squadData = null;     // 阵容数据
    this.marketData = null;    // 市场数据
    this.seasonData = null;    // 赛季数据
    this.settings = null;      // 设置
    this.tutorial = null;      // 新手引导
    this.statistics = null;    // 统计数据
    this.initialized = false;  // 是否已初始化
  }

  /**
   * 初始化数据管理器
   */
  init() {
    console.log('Initializing DataManager...');

    // 加载所有数据
    this.loadAllData();

    // 监听数据变化事件
    this.setupEventListeners();

    this.initialized = true;
    console.log('DataManager initialized');
  }

  /**
   * 加载所有数据
   */
  loadAllData() {
    this.userData = loadUserData();
    this.gameData = loadGameData();
    this.squadData = loadSquadData();
    this.marketData = loadMarketData();
    this.seasonData = loadSeasonData();
    this.settings = loadSettings();
    this.tutorial = loadTutorial();
    this.statistics = loadStatistics();

    // 如果是新玩家，初始化默认数据
    if (!this.userData.id) {
      this.initNewPlayer();
    }

    console.log('All data loaded:', {
      user: this.userData,
      game: this.gameData,
      squad: this.squadData
    });
  }

  /**
   * 初始化新玩家数据
   */
  initNewPlayer() {
    console.log('Initializing new player...');

    // 设置用户ID
    this.userData.id = `player_${Date.now()}`;
    this.userData.gold = GAME_CONFIG.INITIAL_GOLD;

    // 初始化阵容（使用初始球员）
    this.squadData.starters = [...INITIAL_SQUAD];

    // 计算初始战力
    this.updateTeamPower();

    // 保存数据
    this.saveAllData();

    console.log('New player initialized');
  }

  /**
   * 设置事件监听器
   */
  setupEventListeners() {
    // 监听金币变化
    eventBus.on(EVENTS.GOLD_CHANGED, (amount) => {
      this.userData.gold += amount;
      this.saveUserData();
    });

    // 监听战力变化
    eventBus.on(EVENTS.POWER_CHANGED, () => {
      this.updateTeamPower();
    });
  }

  /**
   * 保存所有数据
   */
  saveAllData() {
    saveUserData(this.userData);
    saveGameData(this.gameData);
    saveSquadData(this.squadData);
    saveMarketData(this.marketData);
    saveSeasonData(this.seasonData);
    saveSettings(this.settings);
    saveTutorial(this.tutorial);
    saveStatistics(this.statistics);
  }

  /**
   * 保存用户数据
   */
  saveUserData() {
    saveUserData(this.userData);
  }

  /**
   * 保存游戏数据
   */
  saveGameData() {
    saveGameData(this.gameData);
  }

  /**
   * 保存阵容数据
   */
  saveSquadData() {
    saveSquadData(this.squadData);
  }

  /**
   * 保存市场数据
   */
  saveMarketData() {
    saveMarketData(this.marketData);
  }

  /**
   * 保存赛季数据
   */
  saveSeasonData() {
    saveSeasonData(this.seasonData);
  }

  /**
   * 获取用户数据
   * @returns {Object} 用户数据
   */
  getUserData() {
    return this.userData;
  }

  /**
   * 获取游戏数据
   * @returns {Object} 游戏数据
   */
  getGameData() {
    return this.gameData;
  }

  /**
   * 获取阵容数据
   * @returns {Object} 阵容数据
   */
  getSquadData() {
    return this.squadData;
  }

  /**
   * 获取市场数据
   * @returns {Object} 市场数据
   */
  getMarketData() {
    return this.marketData;
  }

  /**
   * 获取赛季数据
   * @returns {Object} 赛季数据
   */
  getSeasonData() {
    return this.seasonData;
  }

  /**
   * 获取设置
   * @returns {Object} 设置
   */
  getSettings() {
    return this.settings;
  }

  /**
   * 获取新手引导状态
   * @returns {Object} 新手引导状态
   */
  getTutorial() {
    return this.tutorial;
  }

  /**
   * 获取统计数据
   * @returns {Object} 统计数据
   */
  getStatistics() {
    return this.statistics;
  }

  /**
   * 获取金币数量
   * @returns {number} 金币数量
   */
  getGold() {
    return this.userData.gold;
  }

  /**
   * 增加金币
   * @param {number} amount - 金币数量
   */
  addGold(amount) {
    this.userData.gold += amount;
    this.saveUserData();
    eventBus.emit(EVENTS.GOLD_CHANGED, amount);
  }

  /**
   * 减少金币
   * @param {number} amount - 金币数量
   * @returns {boolean} 是否成功
   */
  spendGold(amount) {
    if (this.userData.gold < amount) {
      return false;
    }

    this.userData.gold -= amount;
    this.saveUserData();
    eventBus.emit(EVENTS.GOLD_CHANGED, -amount);
    return true;
  }

  /**
   * 更新球队战力
   */
  updateTeamPower() {
    let totalPower = 0;

    // 计算首发球员战力
    this.squadData.starters.forEach(player => {
      if (player) {
        const playerPower = this.calculatePlayerPower(player);
        totalPower += playerPower;
      }
    });

    this.gameData.power = totalPower;
    this.saveGameData();
    eventBus.emit(EVENTS.POWER_CHANGED, totalPower);
  }

  /**
   * 计算球员战力
   * @param {Object} player - 球员对象
   * @returns {number} 战力值
   */
  calculatePlayerPower(player) {
    if (!player) return 0;

    const { rating, attributes } = player;
    const attrSum = Object.values(attributes).reduce((sum, val) => sum + val, 0);
    return Math.floor(rating * 10 + attrSum / 6);
  }

  /**
   * 获取球队战力
   * @returns {number} 战力值
   */
  getTeamPower() {
    return this.gameData.power;
  }

  /**
   * 添加球员到阵容
   * @param {Object} player - 球员对象
   * @param {number} position - 位置索引（可选）
   */
  addPlayerToSquad(player, position = null) {
    if (position !== null && position >= 0 && position < 11) {
      // 添加到指定位置
      this.squadData.starters[position] = player;
    } else {
      // 添加到替补席
      this.squadData.bench.push(player);
    }

    this.saveSquadData();
    this.updateTeamPower();
  }

  /**
   * 从阵容移除球员
   * @param {number} position - 位置索引
   */
  removePlayerFromSquad(position) {
    if (position >= 0 && position < 11) {
      this.squadData.starters[position] = null;
      this.saveSquadData();
      this.updateTeamPower();
    }
  }

  /**
   * 交换球员位置
   * @param {number} pos1 - 位置1
   * @param {number} pos2 - 位置2
   */
  swapPlayers(pos1, pos2) {
    const temp = this.squadData.starters[pos1];
    this.squadData.starters[pos1] = this.squadData.starters[pos2];
    this.squadData.starters[pos2] = temp;

    this.saveSquadData();
    this.updateTeamPower();
  }

  /**
   * 记录比赛结果
   * @param {string} result - 比赛结果 ('win', 'draw', 'loss')
   * @param {number} goalsScored - 进球数
   * @param {number} goalsConceded - 失球数
   */
  recordMatchResult(result, goalsScored, goalsConceded) {
    // 更新游戏数据
    if (result === 'win') {
      this.gameData.wins++;
    } else if (result === 'draw') {
      this.gameData.draws++;
    } else {
      this.gameData.losses++;
    }

    this.gameData.goalsScored += goalsScored;
    this.gameData.goalsConceded += goalsConceded;

    // 更新统计数据
    this.statistics.totalMatches++;
    if (result === 'win') {
      this.statistics.totalWins++;
    }
    this.statistics.totalGoals += goalsScored;
    this.statistics.lastPlayTime = Date.now();

    this.saveGameData();
    saveStatistics(this.statistics);
  }

  /**
   * 更新设置
   * @param {Object} newSettings - 新设置
   */
  updateSettings(newSettings) {
    this.settings = { ...this.settings, ...newSettings };
    saveSettings(this.settings);
  }

  /**
   * 完成新手引导步骤
   * @param {number} step - 步骤编号
   */
  completeTutorialStep(step) {
    this.tutorial.currentStep = step;
    if (step >= this.tutorial.steps.length) {
      this.tutorial.completed = true;
    }
    saveTutorial(this.tutorial);
  }

  /**
   * 重置游戏数据
   */
  resetGameData() {
    this.initNewPlayer();
    this.saveAllData();
  }
}

// 创建单例
const dataManager = new DataManager();

export default dataManager;
export { DataManager };
