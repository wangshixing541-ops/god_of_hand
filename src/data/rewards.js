/**
 * 奖励配置数据
 * 定义各种奖励类型、等级和掉落规则
 */

/**
 * 奖励类型
 */
export const REWARD_TYPES = {
  GOLD: 'gold',           // 金币
  PLAYER: 'player',       // 球员
  KIT: 'kit',            // 球衣
  TROPHY: 'trophy',      // 奖杯
  BADGE: 'badge',        // 徽章
  EXP: 'exp'             // 经验值
};

/**
 * 奖励稀有度
 */
export const REWARD_RARITY = {
  COMMON: 'common',           // 普通
  UNCOMMON: 'uncommon',       // 优秀
  RARE: 'rare',              // 稀有
  EPIC: 'epic',              // 史诗
  LEGENDARY: 'legendary'      // 传奇
};

/**
 * 奖励等级配置（对应排名）
 */
export const REWARD_TIERS = [
  {
    rank: 1,
    name: '冠军',
    icon: '🏆',
    color: '#FFD700',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 5000, rarity: REWARD_RARITY.LEGENDARY },
      { type: REWARD_TYPES.PLAYER, rarity: REWARD_RARITY.LEGENDARY, count: 1 },
      { type: REWARD_TYPES.TROPHY, id: 'champion_trophy', rarity: REWARD_RARITY.LEGENDARY },
      { type: REWARD_TYPES.EXP, amount: 1000 }
    ]
  },
  {
    rank: 2,
    name: '亚军',
    icon: '🥈',
    color: '#C0C0C0',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 3000, rarity: REWARD_RARITY.EPIC },
      { type: REWARD_TYPES.PLAYER, rarity: REWARD_RARITY.EPIC, count: 1 },
      { type: REWARD_TYPES.TROPHY, id: 'runner_up_trophy', rarity: REWARD_RARITY.EPIC },
      { type: REWARD_TYPES.EXP, amount: 600 }
    ]
  },
  {
    rank: 3,
    name: '季军',
    icon: '🥉',
    color: '#CD7F32',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 2000, rarity: REWARD_RARITY.RARE },
      { type: REWARD_TYPES.PLAYER, rarity: REWARD_RARITY.RARE, count: 1 },
      { type: REWARD_TYPES.TROPHY, id: 'third_place_trophy', rarity: REWARD_RARITY.RARE },
      { type: REWARD_TYPES.EXP, amount: 400 }
    ]
  },
  {
    rank: 4,
    name: '第四名',
    icon: '🎖️',
    color: '#4A90E2',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 1500, rarity: REWARD_RARITY.UNCOMMON },
      { type: REWARD_TYPES.PLAYER, rarity: REWARD_RARITY.UNCOMMON, count: 1 },
      { type: REWARD_TYPES.EXP, amount: 300 }
    ]
  },
  {
    rank: 5,
    name: '第五名',
    icon: '🏅',
    color: '#7B68EE',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 1000, rarity: REWARD_RARITY.COMMON },
      { type: REWARD_TYPES.PLAYER, rarity: REWARD_RARITY.COMMON, count: 1 },
      { type: REWARD_TYPES.EXP, amount: 200 }
    ]
  },
  {
    rank: 6,
    name: '第六名',
    icon: '🎗️',
    color: '#9370DB',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 800, rarity: REWARD_RARITY.COMMON },
      { type: REWARD_TYPES.EXP, amount: 150 }
    ]
  },
  {
    rank: 7,
    name: '第七名',
    icon: '🎫',
    color: '#8B7D6B',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 600, rarity: REWARD_RARITY.COMMON },
      { type: REWARD_TYPES.EXP, amount: 100 }
    ]
  },
  {
    rank: 8,
    name: '第八名',
    icon: '🎪',
    color: '#696969',
    rewards: [
      { type: REWARD_TYPES.GOLD, amount: 400, rarity: REWARD_RARITY.COMMON },
      { type: REWARD_TYPES.EXP, amount: 50 }
    ]
  }
];

/**
 * 比赛胜利奖励
 */
export const MATCH_WIN_REWARDS = {
  gold: { min: 200, max: 500 },
  exp: { min: 50, max: 100 },
  // 随机掉落球员的概率
  playerDropRate: 0.1  // 10%概率
};

/**
 * 比赛平局奖励
 */
export const MATCH_DRAW_REWARDS = {
  gold: { min: 100, max: 200 },
  exp: { min: 20, max: 50 },
  playerDropRate: 0.05  // 5%概率
};

/**
 * 比赛失败奖励
 */
export const MATCH_LOSS_REWARDS = {
  gold: { min: 50, max: 100 },
  exp: { min: 10, max: 30 },
  playerDropRate: 0.02  // 2%概率
};

/**
 * 广告奖励
 */
export const AD_REWARDS = {
  // 激励视频广告
  rewardedVideo: {
    gold: 200,
    playerPack: true  // 可以获得球员包
  },
  // 插屏广告
  interstitial: {
    gold: 50
  }
};

/**
 * 每日登录奖励
 */
export const DAILY_LOGIN_REWARDS = [
  { day: 1, gold: 100, exp: 50 },
  { day: 2, gold: 150, exp: 75 },
  { day: 3, gold: 200, exp: 100, player: { rarity: REWARD_RARITY.COMMON } },
  { day: 4, gold: 250, exp: 125 },
  { day: 5, gold: 300, exp: 150, player: { rarity: REWARD_RARITY.UNCOMMON } },
  { day: 6, gold: 400, exp: 200 },
  { day: 7, gold: 500, exp: 300, player: { rarity: REWARD_RARITY.RARE }, kit: true }
];

/**
 * 成就奖励
 */
export const ACHIEVEMENT_REWARDS = {
  // 首次胜利
  firstWin: {
    gold: 500,
    exp: 100,
    badge: 'first_win'
  },
  // 连胜3场
  winStreak3: {
    gold: 800,
    exp: 200,
    badge: 'win_streak_3'
  },
  // 连胜5场
  winStreak5: {
    gold: 1500,
    exp: 400,
    badge: 'win_streak_5',
    player: { rarity: REWARD_RARITY.RARE }
  },
  // 赢得10场比赛
  win10Matches: {
    gold: 2000,
    exp: 500,
    badge: 'win_10',
    player: { rarity: REWARD_RARITY.EPIC }
  },
  // 战力达到5000
  power5000: {
    gold: 1000,
    exp: 300,
    badge: 'power_5000'
  },
  // 战力达到10000
  power10000: {
    gold: 3000,
    exp: 800,
    badge: 'power_10000',
    player: { rarity: REWARD_RARITY.LEGENDARY }
  },
  // 收集50名球员
  collect50Players: {
    gold: 2500,
    exp: 600,
    badge: 'collector_50'
  },
  // 收集100名球员
  collect100Players: {
    gold: 5000,
    exp: 1200,
    badge: 'collector_100',
    trophy: 'collector_trophy'
  }
};

/**
 * 球衣数据
 */
export const KITS = [
  { id: 'kit_red', name: '红色球衣', color: '#FF0000', rarity: REWARD_RARITY.COMMON },
  { id: 'kit_blue', name: '蓝色球衣', color: '#0000FF', rarity: REWARD_RARITY.COMMON },
  { id: 'kit_green', name: '绿色球衣', color: '#00FF00', rarity: REWARD_RARITY.COMMON },
  { id: 'kit_yellow', name: '黄色球衣', color: '#FFFF00', rarity: REWARD_RARITY.UNCOMMON },
  { id: 'kit_black', name: '黑色球衣', color: '#000000', rarity: REWARD_RARITY.UNCOMMON },
  { id: 'kit_white', name: '白色球衣', color: '#FFFFFF', rarity: REWARD_RARITY.UNCOMMON },
  { id: 'kit_gold', name: '金色球衣', color: '#FFD700', rarity: REWARD_RARITY.RARE },
  { id: 'kit_silver', name: '银色球衣', color: '#C0C0C0', rarity: REWARD_RARITY.RARE },
  { id: 'kit_rainbow', name: '彩虹球衣', color: 'rainbow', rarity: REWARD_RARITY.EPIC },
  { id: 'kit_champion', name: '冠军球衣', color: '#FFD700', rarity: REWARD_RARITY.LEGENDARY }
];

/**
 * 奖杯数据
 */
export const TROPHIES = [
  { id: 'champion_trophy', name: '冠军奖杯', icon: '🏆', rarity: REWARD_RARITY.LEGENDARY },
  { id: 'runner_up_trophy', name: '亚军奖杯', icon: '🥈', rarity: REWARD_RARITY.EPIC },
  { id: 'third_place_trophy', name: '季军奖杯', icon: '🥉', rarity: REWARD_RARITY.RARE },
  { id: 'collector_trophy', name: '收藏家奖杯', icon: '🏅', rarity: REWARD_RARITY.EPIC },
  { id: 'win_streak_trophy', name: '连胜奖杯', icon: '🎖️', rarity: REWARD_RARITY.RARE }
];

/**
 * 根据排名获取奖励
 * @param {number} rank - 排名
 * @returns {Object} 奖励对象
 */
export function getRewardByRank(rank) {
  return REWARD_TIERS.find(tier => tier.rank === rank) || REWARD_TIERS[REWARD_TIERS.length - 1];
}

/**
 * 根据稀有度获取颜色
 * @param {string} rarity - 稀有度
 * @returns {string} 颜色值
 */
export function getRarityColor(rarity) {
  const colors = {
    [REWARD_RARITY.COMMON]: '#808080',
    [REWARD_RARITY.UNCOMMON]: '#00FF00',
    [REWARD_RARITY.RARE]: '#0080FF',
    [REWARD_RARITY.EPIC]: '#A020F0',
    [REWARD_RARITY.LEGENDARY]: '#FFD700'
  };
  return colors[rarity] || colors[REWARD_RARITY.COMMON];
}

/**
 * 根据稀有度获取中文名称
 * @param {string} rarity - 稀有度
 * @returns {string} 中文名称
 */
export function getRarityName(rarity) {
  const names = {
    [REWARD_RARITY.COMMON]: '普通',
    [REWARD_RARITY.UNCOMMON]: '优秀',
    [REWARD_RARITY.RARE]: '稀有',
    [REWARD_RARITY.EPIC]: '史诗',
    [REWARD_RARITY.LEGENDARY]: '传奇'
  };
  return names[rarity] || names[REWARD_RARITY.COMMON];
}

/**
 * 计算比赛奖励
 * @param {string} result - 比赛结果 ('win', 'draw', 'loss')
 * @param {number} powerDiff - 战力差距
 * @returns {Object} 奖励对象
 */
export function calculateMatchRewards(result, powerDiff = 0) {
  let baseRewards;

  switch (result) {
    case 'win':
      baseRewards = MATCH_WIN_REWARDS;
      break;
    case 'draw':
      baseRewards = MATCH_DRAW_REWARDS;
      break;
    case 'loss':
      baseRewards = MATCH_LOSS_REWARDS;
      break;
    default:
      baseRewards = MATCH_LOSS_REWARDS;
  }

  // 计算金币奖励（基础值 + 随机浮动）
  const goldReward = Math.floor(
    baseRewards.gold.min + Math.random() * (baseRewards.gold.max - baseRewards.gold.min)
  );

  // 计算经验奖励
  const expReward = Math.floor(
    baseRewards.exp.min + Math.random() * (baseRewards.exp.max - baseRewards.exp.min)
  );

  // 战力差距加成（击败更强的对手获得更多奖励）
  const powerBonus = powerDiff > 0 ? Math.floor(powerDiff * 0.1) : 0;

  // 判断是否掉落球员
  const dropPlayer = Math.random() < baseRewards.playerDropRate;

  return {
    gold: goldReward + powerBonus,
    exp: expReward + Math.floor(powerBonus * 0.5),
    dropPlayer,
    playerRarity: dropPlayer ? getRandomRarityByResult(result) : null
  };
}

/**
 * 根据比赛结果获取随机稀有度
 * @param {string} result - 比赛结果
 * @returns {string} 稀有度
 */
function getRandomRarityByResult(result) {
  const rand = Math.random();

  if (result === 'win') {
    if (rand < 0.5) return REWARD_RARITY.COMMON;
    if (rand < 0.8) return REWARD_RARITY.UNCOMMON;
    if (rand < 0.95) return REWARD_RARITY.RARE;
    if (rand < 0.99) return REWARD_RARITY.EPIC;
    return REWARD_RARITY.LEGENDARY;
  } else if (result === 'draw') {
    if (rand < 0.7) return REWARD_RARITY.COMMON;
    if (rand < 0.95) return REWARD_RARITY.UNCOMMON;
    return REWARD_RARITY.RARE;
  } else {
    if (rand < 0.9) return REWARD_RARITY.COMMON;
    return REWARD_RARITY.UNCOMMON;
  }
}

export default {
  REWARD_TYPES,
  REWARD_RARITY,
  REWARD_TIERS,
  MATCH_WIN_REWARDS,
  MATCH_DRAW_REWARDS,
  MATCH_LOSS_REWARDS,
  AD_REWARDS,
  DAILY_LOGIN_REWARDS,
  ACHIEVEMENT_REWARDS,
  KITS,
  TROPHIES,
  getRewardByRank,
  getRarityColor,
  getRarityName,
  calculateMatchRewards
};
