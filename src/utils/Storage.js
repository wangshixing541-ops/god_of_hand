/**
 * 本地存储管理器
 * 负责游戏数据的持久化存储和读取
 */

const STORAGE_PREFIX = 'god_of_hand_';

/**
 * 存储管理器类
 */
class Storage {
  constructor() {
    this.cache = {}; // 内存缓存
  }

  /**
   * 保存数据
   * @param {string} key - 键名
   * @param {*} value - 值
   * @returns {boolean} 是否成功
   */
  set(key, value) {
    try {
      const fullKey = STORAGE_PREFIX + key;
      const jsonValue = JSON.stringify(value);

      // 保存到内存缓存
      this.cache[key] = value;

      // 保存到本地存储
      if (typeof tt !== 'undefined' && tt.setStorageSync) {
        tt.setStorageSync(fullKey, jsonValue);
      } else {
        // 降级到 localStorage（开发环境）
        localStorage.setItem(fullKey, jsonValue);
      }

      return true;
    } catch (error) {
      console.error('Storage set error:', error);
      return false;
    }
  }

  /**
   * 读取数据
   * @param {string} key - 键名
   * @param {*} defaultValue - 默认值
   * @returns {*} 读取的值
   */
  get(key, defaultValue = null) {
    try {
      // 先从内存缓存读取
      if (this.cache.hasOwnProperty(key)) {
        return this.cache[key];
      }

      const fullKey = STORAGE_PREFIX + key;
      let jsonValue;

      // 从本地存储读取
      if (typeof tt !== 'undefined' && tt.getStorageSync) {
        jsonValue = tt.getStorageSync(fullKey);
      } else {
        // 降级到 localStorage（开发环境）
        jsonValue = localStorage.getItem(fullKey);
      }

      if (jsonValue === null || jsonValue === undefined || jsonValue === '') {
        return defaultValue;
      }

      const value = JSON.parse(jsonValue);

      // 更新内存缓存
      this.cache[key] = value;

      return value;
    } catch (error) {
      console.error('Storage get error:', error);
      return defaultValue;
    }
  }

  /**
   * 删除数据
   * @param {string} key - 键名
   * @returns {boolean} 是否成功
   */
  remove(key) {
    try {
      const fullKey = STORAGE_PREFIX + key;

      // 从内存缓存删除
      delete this.cache[key];

      // 从本地存储删除
      if (typeof tt !== 'undefined' && tt.removeStorageSync) {
        tt.removeStorageSync(fullKey);
      } else {
        localStorage.removeItem(fullKey);
      }

      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  }

  /**
   * 清空所有数据
   * @returns {boolean} 是否成功
   */
  clear() {
    try {
      // 清空内存缓存
      this.cache = {};

      // 清空本地存储（只清空本游戏的数据）
      if (typeof tt !== 'undefined' && tt.getStorageInfoSync) {
        const info = tt.getStorageInfoSync();
        info.keys.forEach(key => {
          if (key.startsWith(STORAGE_PREFIX)) {
            tt.removeStorageSync(key);
          }
        });
      } else {
        // 降级到 localStorage
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith(STORAGE_PREFIX)) {
            localStorage.removeItem(key);
          }
        });
      }

      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  }

  /**
   * 检查键是否存在
   * @param {string} key - 键名
   * @returns {boolean} 是否存在
   */
  has(key) {
    const value = this.get(key);
    return value !== null && value !== undefined;
  }

  /**
   * 获取所有键
   * @returns {Array} 键名数组
   */
  keys() {
    try {
      if (typeof tt !== 'undefined' && tt.getStorageInfoSync) {
        const info = tt.getStorageInfoSync();
        return info.keys
          .filter(key => key.startsWith(STORAGE_PREFIX))
          .map(key => key.replace(STORAGE_PREFIX, ''));
      } else {
        return Object.keys(localStorage)
          .filter(key => key.startsWith(STORAGE_PREFIX))
          .map(key => key.replace(STORAGE_PREFIX, ''));
      }
    } catch (error) {
      console.error('Storage keys error:', error);
      return [];
    }
  }

  /**
   * 获取存储信息
   * @returns {Object} 存储信息 {keys, currentSize, limitSize}
   */
  getInfo() {
    try {
      if (typeof tt !== 'undefined' && tt.getStorageInfoSync) {
        return tt.getStorageInfoSync();
      } else {
        // 降级方案
        const keys = this.keys();
        return {
          keys,
          currentSize: 0,
          limitSize: 10240 // 10MB
        };
      }
    } catch (error) {
      console.error('Storage getInfo error:', error);
      return { keys: [], currentSize: 0, limitSize: 0 };
    }
  }
}

// 创建单例
const storage = new Storage();

// 游戏数据存储键名
export const STORAGE_KEYS = {
  USER_DATA: 'user_data',           // 用户数据
  GAME_DATA: 'game_data',           // 游戏数据
  SQUAD_DATA: 'squad_data',         // 阵容数据
  MARKET_DATA: 'market_data',       // 市场数据
  SEASON_DATA: 'season_data',       // 赛季数据
  SETTINGS: 'settings',             // 设置
  TUTORIAL: 'tutorial',             // 新手引导
  STATISTICS: 'statistics'          // 统计数据
};

/**
 * 保存用户数据
 * @param {Object} userData - 用户数据
 */
export function saveUserData(userData) {
  return storage.set(STORAGE_KEYS.USER_DATA, userData);
}

/**
 * 读取用户数据
 * @returns {Object} 用户数据
 */
export function loadUserData() {
  return storage.get(STORAGE_KEYS.USER_DATA, {
    id: null,
    nickname: '玩家',
    avatar: null,
    gold: 1500,
    level: 1,
    exp: 0,
    createdAt: Date.now()
  });
}

/**
 * 保存游戏数据
 * @param {Object} gameData - 游戏数据
 */
export function saveGameData(gameData) {
  return storage.set(STORAGE_KEYS.GAME_DATA, gameData);
}

/**
 * 读取游戏数据
 * @returns {Object} 游戏数据
 */
export function loadGameData() {
  return storage.get(STORAGE_KEYS.GAME_DATA, {
    teamName: 'Club United',
    teamBadge: null,
    power: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsScored: 0,
    goalsConceded: 0
  });
}

/**
 * 保存阵容数据
 * @param {Object} squadData - 阵容数据
 */
export function saveSquadData(squadData) {
  return storage.set(STORAGE_KEYS.SQUAD_DATA, squadData);
}

/**
 * 读取阵容数据
 * @returns {Object} 阵容数据
 */
export function loadSquadData() {
  return storage.get(STORAGE_KEYS.SQUAD_DATA, {
    formation: '4-3-3',
    tactic: '传控',
    starters: new Array(11).fill(null),  // 首发11人
    bench: [],                            // 替补席
    reserves: [],                         // 预备队
    initialized: false                    // 是否已初始化
  });
}

/**
 * 保存市场数据
 * @param {Object} marketData - 市场数据
 */
export function saveMarketData(marketData) {
  return storage.set(STORAGE_KEYS.MARKET_DATA, marketData);
}

/**
 * 读取市场数据
 * @returns {Object} 市场数据
 */
export function loadMarketData() {
  return storage.get(STORAGE_KEYS.MARKET_DATA, {
    players: [],
    lastRefreshTime: 0,
    refreshCooldown: 300
  });
}

/**
 * 保存赛季数据
 * @param {Object} seasonData - 赛季数据
 */
export function saveSeasonData(seasonData) {
  return storage.set(STORAGE_KEYS.SEASON_DATA, seasonData);
}

/**
 * 读取赛季数据
 * @returns {Object} 赛季数据
 */
export function loadSeasonData() {
  return storage.get(STORAGE_KEYS.SEASON_DATA, {
    currentRound: 1,
    totalRounds: 10,
    matches: [],
    standings: [],
    rewards: []
  });
}

/**
 * 保存设置
 * @param {Object} settings - 设置
 */
export function saveSettings(settings) {
  return storage.set(STORAGE_KEYS.SETTINGS, settings);
}

/**
 * 读取设置
 * @returns {Object} 设置
 */
export function loadSettings() {
  return storage.get(STORAGE_KEYS.SETTINGS, {
    soundEnabled: true,
    musicEnabled: true,
    vibrationEnabled: true,
    language: 'zh-CN'
  });
}

/**
 * 保存新手引导状态
 * @param {Object} tutorial - 新手引导状态
 */
export function saveTutorial(tutorial) {
  return storage.set(STORAGE_KEYS.TUTORIAL, tutorial);
}

/**
 * 读取新手引导状态
 * @returns {Object} 新手引导状态
 */
export function loadTutorial() {
  return storage.get(STORAGE_KEYS.TUTORIAL, {
    completed: false,
    currentStep: 0,
    steps: []
  });
}

/**
 * 保存统计数据
 * @param {Object} statistics - 统计数据
 */
export function saveStatistics(statistics) {
  return storage.set(STORAGE_KEYS.STATISTICS, statistics);
}

/**
 * 读取统计数据
 * @returns {Object} 统计数据
 */
export function loadStatistics() {
  return storage.get(STORAGE_KEYS.STATISTICS, {
    totalMatches: 0,
    totalWins: 0,
    totalGoals: 0,
    playTime: 0,
    lastPlayTime: Date.now()
  });
}

/**
 * 重置所有游戏数据
 */
export function resetAllData() {
  return storage.clear();
}

/**
 * 导出存储实例
 */
export default storage;
