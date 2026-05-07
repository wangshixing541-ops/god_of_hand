/**
 * 战术配置数据
 * 定义各种足球战术及其效果
 */

/**
 * 战术类型
 */
export const TACTICS = {
  LONG_SHOT: 'long_shot',           // 中场远射
  MIDFIELD_INTERCEPT: 'intercept',  // 中场拦截
  POSSESSION: 'possession',         // 传控
  PARK_BUS: 'park_bus',             // 大巴战术
  TOTAL_FOOTBALL: 'total_football'  // 全攻全守
};

/**
 * 中场远射战术
 */
export const TACTIC_LONG_SHOT = {
  id: TACTICS.LONG_SHOT,
  name: '中场远射',
  description: '鼓励中场球员远距离射门，增加射门次数',
  effects: {
    shooting: 10,      // 射门属性加成
    passing: -5,       // 传球属性减少
    attacking: 15,     // 进攻倾向增加
    defending: -10     // 防守倾向减少
  },
  icon: '🎯'
};

/**
 * 中场拦截战术
 */
export const TACTIC_MIDFIELD_INTERCEPT = {
  id: TACTICS.MIDFIELD_INTERCEPT,
  name: '中场拦截',
  description: '加强中场防守，提高拦截和抢断能力',
  effects: {
    defending: 15,     // 防守属性加成
    physical: 10,      // 身体对抗加成
    attacking: -10,    // 进攻倾向减少
    passing: -5        // 传球属性减少
  },
  icon: '🛡️'
};

/**
 * 传控战术
 */
export const TACTIC_POSSESSION = {
  id: TACTICS.POSSESSION,
  name: '传控',
  description: '注重控球和传球配合，提高传球成功率',
  effects: {
    passing: 15,       // 传球属性加成
    dribbling: 10,     // 盘带属性加成
    pace: -5,          // 速度属性减少
    shooting: -5       // 射门属性减少
  },
  icon: '⚽'
};

/**
 * 大巴战术
 */
export const TACTIC_PARK_BUS = {
  id: TACTICS.PARK_BUS,
  name: '大巴战术',
  description: '全员回防，极致防守，减少失球',
  effects: {
    defending: 20,     // 防守属性大幅加成
    physical: 15,      // 身体对抗加成
    attacking: -20,    // 进攻倾向大幅减少
    pace: -10          // 速度属性减少
  },
  icon: '🚌'
};

/**
 * 全攻全守战术
 */
export const TACTIC_TOTAL_FOOTBALL = {
  id: TACTICS.TOTAL_FOOTBALL,
  name: '全攻全守',
  description: '攻守平衡，球员位置灵活转换',
  effects: {
    pace: 10,          // 速度属性加成
    stamina: 10,       // 体力消耗增加
    attacking: 10,     // 进攻倾向增加
    defending: 10      // 防守倾向增加
  },
  icon: '⚡'
};

/**
 * 所有可用战术
 */
export const ALL_TACTICS = [
  TACTIC_LONG_SHOT,
  TACTIC_MIDFIELD_INTERCEPT,
  TACTIC_POSSESSION,
  TACTIC_PARK_BUS,
  TACTIC_TOTAL_FOOTBALL
];

/**
 * 根据ID获取战术
 * @param {string} tacticId - 战术ID
 * @returns {Object} 战术对象
 */
export function getTacticById(tacticId) {
  return ALL_TACTICS.find(t => t.id === tacticId) || TACTIC_POSSESSION;
}

/**
 * 根据名称获取战术
 * @param {string} tacticName - 战术名称
 * @returns {Object} 战术对象
 */
export function getTacticByName(tacticName) {
  return ALL_TACTICS.find(t => t.name === tacticName) || TACTIC_POSSESSION;
}

/**
 * 应用战术效果到球员
 * @param {Object} player - 球员对象
 * @param {Object} tactic - 战术对象
 * @returns {Object} 应用战术后的球员属性
 */
export function applyTacticToPlayer(player, tactic) {
  if (!player || !tactic) return player;

  const modifiedPlayer = { ...player };
  const effects = tactic.effects;

  // 应用战术效果到球员属性
  if (effects.shooting && player.attributes.SHO) {
    modifiedPlayer.attributes = { ...modifiedPlayer.attributes };
    modifiedPlayer.attributes.SHO = Math.min(99, Math.max(1, player.attributes.SHO + effects.shooting));
  }

  if (effects.passing && player.attributes.PAS) {
    modifiedPlayer.attributes = { ...modifiedPlayer.attributes };
    modifiedPlayer.attributes.PAS = Math.min(99, Math.max(1, player.attributes.PAS + effects.passing));
  }

  if (effects.defending && player.attributes.DEF) {
    modifiedPlayer.attributes = { ...modifiedPlayer.attributes };
    modifiedPlayer.attributes.DEF = Math.min(99, Math.max(1, player.attributes.DEF + effects.defending));
  }

  if (effects.physical && player.attributes.PHY) {
    modifiedPlayer.attributes = { ...modifiedPlayer.attributes };
    modifiedPlayer.attributes.PHY = Math.min(99, Math.max(1, player.attributes.PHY + effects.physical));
  }

  if (effects.pace && player.attributes.PAC) {
    modifiedPlayer.attributes = { ...modifiedPlayer.attributes };
    modifiedPlayer.attributes.PAC = Math.min(99, Math.max(1, player.attributes.PAC + effects.pace));
  }

  if (effects.dribbling && player.attributes.DRI) {
    modifiedPlayer.attributes = { ...modifiedPlayer.attributes };
    modifiedPlayer.attributes.DRI = Math.min(99, Math.max(1, player.attributes.DRI + effects.dribbling));
  }

  return modifiedPlayer;
}

/**
 * 计算战术对球队的整体影响
 * @param {Array} players - 球员数组
 * @param {Object} tactic - 战术对象
 * @returns {Object} 战术影响统计
 */
export function calculateTacticImpact(players, tactic) {
  if (!players || !tactic) return { attacking: 0, defending: 0 };

  const effects = tactic.effects;
  let attackingBonus = 0;
  let defendingBonus = 0;

  players.forEach(player => {
    if (player) {
      attackingBonus += effects.attacking || 0;
      defendingBonus += effects.defending || 0;
    }
  });

  return {
    attacking: attackingBonus,
    defending: defendingBonus,
    totalImpact: attackingBonus + defendingBonus
  };
}

export default {
  TACTICS,
  TACTIC_LONG_SHOT,
  TACTIC_MIDFIELD_INTERCEPT,
  TACTIC_POSSESSION,
  TACTIC_PARK_BUS,
  TACTIC_TOTAL_FOOTBALL,
  ALL_TACTICS,
  getTacticById,
  getTacticByName,
  applyTacticToPlayer,
  calculateTacticImpact
};
