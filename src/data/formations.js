/**
 * 阵型配置数据
 * 定义各种足球阵型的球员位置
 */

import { POSITIONS } from '../utils/Constants.js';

/**
 * 4-3-3 阵型（默认阵型）
 * 4名后卫，3名中场，3名前锋
 */
export const FORMATION_433 = {
  id: '433',
  name: '4-3-3',
  description: '平衡型阵型，攻守兼备',
  positions: [
    // 门将
    { index: 0, position: POSITIONS.GK, x: 0.5, y: 0.88, label: 'GK' },

    // 后卫线
    { index: 1, position: POSITIONS.LB, x: 0.15, y: 0.68, label: 'LB' },
    { index: 2, position: POSITIONS.CB, x: 0.35, y: 0.72, label: 'CB' },
    { index: 3, position: POSITIONS.CB, x: 0.65, y: 0.72, label: 'CB' },
    { index: 4, position: POSITIONS.RB, x: 0.85, y: 0.68, label: 'RB' },

    // 中场线
    { index: 5, position: POSITIONS.LM, x: 0.2, y: 0.48, label: 'LM' },
    { index: 6, position: POSITIONS.CM, x: 0.5, y: 0.5, label: 'CM' },
    { index: 7, position: POSITIONS.RM, x: 0.8, y: 0.48, label: 'RM' },

    // 前锋线
    { index: 8, position: POSITIONS.LW, x: 0.15, y: 0.22, label: 'LW' },
    { index: 9, position: POSITIONS.ST, x: 0.5, y: 0.18, label: 'ST' },
    { index: 10, position: POSITIONS.RW, x: 0.85, y: 0.22, label: 'RW' }
  ]
};

/**
 * 4-4-2 阵型
 * 4名后卫，4名中场，2名前锋
 */
export const FORMATION_442 = {
  id: '442',
  name: '4-4-2',
  description: '经典阵型，中场控制力强',
  positions: [
    // 门将
    { index: 0, position: POSITIONS.GK, x: 0.5, y: 0.88, label: 'GK' },

    // 后卫线
    { index: 1, position: POSITIONS.LB, x: 0.15, y: 0.68, label: 'LB' },
    { index: 2, position: POSITIONS.CB, x: 0.35, y: 0.72, label: 'CB' },
    { index: 3, position: POSITIONS.CB, x: 0.65, y: 0.72, label: 'CB' },
    { index: 4, position: POSITIONS.RB, x: 0.85, y: 0.68, label: 'RB' },

    // 中场线
    { index: 5, position: POSITIONS.LM, x: 0.15, y: 0.45, label: 'LM' },
    { index: 6, position: POSITIONS.CM, x: 0.38, y: 0.48, label: 'CM' },
    { index: 7, position: POSITIONS.CM, x: 0.62, y: 0.48, label: 'CM' },
    { index: 8, position: POSITIONS.RM, x: 0.85, y: 0.45, label: 'RM' },

    // 前锋线
    { index: 9, position: POSITIONS.ST, x: 0.35, y: 0.18, label: 'ST' },
    { index: 10, position: POSITIONS.ST, x: 0.65, y: 0.18, label: 'ST' }
  ]
};

/**
 * 3-5-2 阵型
 * 3名后卫，5名中场，2名前锋
 */
export const FORMATION_352 = {
  id: '352',
  name: '3-5-2',
  description: '中场人数优势，边路活跃',
  positions: [
    // 门将
    { index: 0, position: POSITIONS.GK, x: 0.5, y: 0.88, label: 'GK' },

    // 后卫线
    { index: 1, position: POSITIONS.CB, x: 0.25, y: 0.7, label: 'CB' },
    { index: 2, position: POSITIONS.CB, x: 0.5, y: 0.72, label: 'CB' },
    { index: 3, position: POSITIONS.CB, x: 0.75, y: 0.7, label: 'CB' },

    // 中场线
    { index: 4, position: POSITIONS.LM, x: 0.1, y: 0.48, label: 'LM' },
    { index: 5, position: POSITIONS.CM, x: 0.3, y: 0.5, label: 'CM' },
    { index: 6, position: POSITIONS.CM, x: 0.5, y: 0.52, label: 'CM' },
    { index: 7, position: POSITIONS.CM, x: 0.7, y: 0.5, label: 'CM' },
    { index: 8, position: POSITIONS.RM, x: 0.9, y: 0.48, label: 'RM' },

    // 前锋线
    { index: 9, position: POSITIONS.ST, x: 0.35, y: 0.18, label: 'ST' },
    { index: 10, position: POSITIONS.ST, x: 0.65, y: 0.18, label: 'ST' }
  ]
};

/**
 * 4-2-3-1 阵型
 * 4名后卫，2名防守中场，3名攻击中场，1名前锋
 */
export const FORMATION_4231 = {
  id: '4231',
  name: '4-2-3-1',
  description: '防守稳固，进攻多变',
  positions: [
    // 门将
    { index: 0, position: POSITIONS.GK, x: 0.5, y: 0.88, label: 'GK' },

    // 后卫线
    { index: 1, position: POSITIONS.LB, x: 0.15, y: 0.68, label: 'LB' },
    { index: 2, position: POSITIONS.CB, x: 0.35, y: 0.72, label: 'CB' },
    { index: 3, position: POSITIONS.CB, x: 0.65, y: 0.72, label: 'CB' },
    { index: 4, position: POSITIONS.RB, x: 0.85, y: 0.68, label: 'RB' },

    // 防守中场
    { index: 5, position: POSITIONS.CM, x: 0.35, y: 0.52, label: 'CDM' },
    { index: 6, position: POSITIONS.CM, x: 0.65, y: 0.52, label: 'CDM' },

    // 攻击中场
    { index: 7, position: POSITIONS.LM, x: 0.15, y: 0.32, label: 'LAM' },
    { index: 8, position: POSITIONS.CM, x: 0.5, y: 0.35, label: 'CAM' },
    { index: 9, position: POSITIONS.RM, x: 0.85, y: 0.32, label: 'RAM' },

    // 前锋
    { index: 10, position: POSITIONS.ST, x: 0.5, y: 0.15, label: 'ST' }
  ]
};

/**
 * 3-4-3 阵型
 * 3名后卫，4名中场，3名前锋
 */
export const FORMATION_343 = {
  id: '343',
  name: '3-4-3',
  description: '进攻型阵型，火力强大',
  positions: [
    // 门将
    { index: 0, position: POSITIONS.GK, x: 0.5, y: 0.88, label: 'GK' },

    // 后卫线
    { index: 1, position: POSITIONS.CB, x: 0.25, y: 0.7, label: 'CB' },
    { index: 2, position: POSITIONS.CB, x: 0.5, y: 0.72, label: 'CB' },
    { index: 3, position: POSITIONS.CB, x: 0.75, y: 0.7, label: 'CB' },

    // 中场线
    { index: 4, position: POSITIONS.LM, x: 0.15, y: 0.48, label: 'LM' },
    { index: 5, position: POSITIONS.CM, x: 0.38, y: 0.5, label: 'CM' },
    { index: 6, position: POSITIONS.CM, x: 0.62, y: 0.5, label: 'CM' },
    { index: 7, position: POSITIONS.RM, x: 0.85, y: 0.48, label: 'RM' },

    // 前锋线
    { index: 8, position: POSITIONS.LW, x: 0.15, y: 0.22, label: 'LW' },
    { index: 9, position: POSITIONS.ST, x: 0.5, y: 0.18, label: 'ST' },
    { index: 10, position: POSITIONS.RW, x: 0.85, y: 0.22, label: 'RW' }
  ]
};

/**
 * 5-4-1 阵型
 * 5名后卫，4名中场，1名前锋
 */
export const FORMATION_541 = {
  id: '541',
  name: '5-4-1',
  description: '防守型阵型，注重防守稳固',
  positions: [
    // 门将
    { index: 0, position: POSITIONS.GK, x: 0.5, y: 0.88, label: 'GK' },

    // 后卫线
    { index: 1, position: POSITIONS.LB, x: 0.1, y: 0.68, label: 'LB' },
    { index: 2, position: POSITIONS.CB, x: 0.28, y: 0.72, label: 'CB' },
    { index: 3, position: POSITIONS.CB, x: 0.5, y: 0.74, label: 'CB' },
    { index: 4, position: POSITIONS.CB, x: 0.72, y: 0.72, label: 'CB' },
    { index: 5, position: POSITIONS.RB, x: 0.9, y: 0.68, label: 'RB' },

    // 中场线
    { index: 6, position: POSITIONS.LM, x: 0.2, y: 0.45, label: 'LM' },
    { index: 7, position: POSITIONS.CM, x: 0.4, y: 0.48, label: 'CM' },
    { index: 8, position: POSITIONS.CM, x: 0.6, y: 0.48, label: 'CM' },
    { index: 9, position: POSITIONS.RM, x: 0.8, y: 0.45, label: 'RM' },

    // 前锋线
    { index: 10, position: POSITIONS.ST, x: 0.5, y: 0.18, label: 'ST' }
  ]
};

/**
 * 所有可用阵型
 */
export const ALL_FORMATIONS = [
  FORMATION_541,
  FORMATION_442,
  FORMATION_352,
  FORMATION_433,
  FORMATION_343
];

/**
 * 根据ID获取阵型
 * @param {string} formationId - 阵型ID
 * @returns {Object} 阵型对象
 */
export function getFormationById(formationId) {
  return ALL_FORMATIONS.find(f => f.id === formationId) || FORMATION_433;
}

/**
 * 获取阵型位置要求
 * @param {Object} formation - 阵型对象
 * @returns {Object} 位置统计 {GK: 1, CB: 2, ...}
 */
export function getFormationPositionRequirements(formation) {
  const requirements = {};

  formation.positions.forEach(pos => {
    const position = pos.position;
    requirements[position] = (requirements[position] || 0) + 1;
  });

  return requirements;
}

/**
 * 检查球员是否适合该位置
 * @param {Object} player - 球员对象
 * @param {string} requiredPosition - 需要的位置
 * @returns {boolean} 是否适合
 */
export function isPlayerSuitableForPosition(player, requiredPosition) {
  if (!player) return false;

  // 完全匹配
  if (player.position === requiredPosition) return true;

  // 位置兼容性规则
  const compatibility = {
    [POSITIONS.CB]: [POSITIONS.CB, POSITIONS.LB, POSITIONS.RB], // 中后卫可以打边后卫
    [POSITIONS.LB]: [POSITIONS.LB, POSITIONS.CB, POSITIONS.LM], // 左后卫可以打中后卫或左中场
    [POSITIONS.RB]: [POSITIONS.RB, POSITIONS.CB, POSITIONS.RM], // 右后卫可以打中后卫或右中场
    [POSITIONS.CM]: [POSITIONS.CM, POSITIONS.LM, POSITIONS.RM], // 中中场可以打边中场
    [POSITIONS.LM]: [POSITIONS.LM, POSITIONS.CM, POSITIONS.LW], // 左中场可以打中中场或左边锋
    [POSITIONS.RM]: [POSITIONS.RM, POSITIONS.CM, POSITIONS.RW], // 右中场可以打中中场或右边锋
    [POSITIONS.LW]: [POSITIONS.LW, POSITIONS.LM, POSITIONS.ST], // 左边锋可以打左中场或前锋
    [POSITIONS.RW]: [POSITIONS.RW, POSITIONS.RM, POSITIONS.ST], // 右边锋可以打右中场或前锋
    [POSITIONS.ST]: [POSITIONS.ST, POSITIONS.LW, POSITIONS.RW]  // 前锋可以打边锋
  };

  const compatiblePositions = compatibility[requiredPosition] || [requiredPosition];
  return compatiblePositions.includes(player.position);
}

/**
 * 计算球员在该位置的适应度
 * @param {Object} player - 球员对象
 * @param {string} requiredPosition - 需要的位置
 * @returns {number} 适应度 (0-1)
 */
export function getPlayerPositionFitness(player, requiredPosition) {
  if (!player) return 0;

  // 完全匹配
  if (player.position === requiredPosition) return 1.0;

  // 兼容位置
  if (isPlayerSuitableForPosition(player, requiredPosition)) return 0.7;

  // 不适合
  return 0.3;
}

export default {
  FORMATION_541,
  FORMATION_433,
  FORMATION_442,
  FORMATION_352,
  FORMATION_4231,
  FORMATION_343,
  ALL_FORMATIONS,
  getFormationById,
  getFormationPositionRequirements,
  isPlayerSuitableForPosition,
  getPlayerPositionFitness
};
