/**
 * 球员数据配置
 * 包含所有可用球员的数据
 */

import { POSITIONS } from '../utils/Constants.js';

/**
 * 生成球员数据
 * @param {number} id - 球员ID
 * @param {string} name - 球员名字
 * @param {string} position - 位置
 * @param {number} rating - 评分 (60-99)
 * @param {Object} attributes - 属性 {PAC, SHO, PAS, DRI, DEF, PHY}
 * @param {number} price - 价格
 * @returns {Object} 球员对象
 */
function createPlayer(id, name, position, rating, attributes, price) {
  return {
    id,
    name,
    position,
    rating,
    attributes,
    price,
    avatar: `player_${id}.png` // 球员头像路径
  };
}

/**
 * 初始球员池（用于转会市场）
 */
export const PLAYER_POOL = [
  // 传奇级门将 (90+)
  createPlayer(1, 'Manuel Neuer', POSITIONS.GK, 90, { PAC: 58, SHO: 62, PAS: 85, DRI: 82, DEF: 50, PHY: 88 }, 5000),
  createPlayer(2, 'Jan Oblak', POSITIONS.GK, 91, { PAC: 50, SHO: 55, PAS: 78, DRI: 75, DEF: 52, PHY: 90 }, 5500),

  // 史诗级门将 (85-89)
  createPlayer(3, 'Alisson Becker', POSITIONS.GK, 89, { PAC: 60, SHO: 58, PAS: 82, DRI: 80, DEF: 48, PHY: 86 }, 4000),
  createPlayer(4, 'Ederson', POSITIONS.GK, 88, { PAC: 62, SHO: 60, PAS: 88, DRI: 84, DEF: 45, PHY: 84 }, 3800),
  createPlayer(5, 'Marc-André ter Stegen', POSITIONS.GK, 87, { PAC: 55, SHO: 56, PAS: 80, DRI: 78, DEF: 50, PHY: 85 }, 3500),

  // 稀有级门将 (80-84)
  createPlayer(6, 'Thibaut Courtois', POSITIONS.GK, 84, { PAC: 52, SHO: 54, PAS: 75, DRI: 72, DEF: 48, PHY: 82 }, 2500),
  createPlayer(7, 'Gianluigi Donnarumma', POSITIONS.GK, 83, { PAC: 58, SHO: 52, PAS: 70, DRI: 68, DEF: 50, PHY: 80 }, 2200),

  // 传奇级后卫 (90+)
  createPlayer(10, 'Virgil van Dijk', POSITIONS.CB, 90, { PAC: 77, SHO: 60, PAS: 70, DRI: 72, DEF: 91, PHY: 86 }, 5200),
  createPlayer(11, 'Sergio Ramos', POSITIONS.CB, 89, { PAC: 75, SHO: 64, PAS: 72, DRI: 70, DEF: 89, PHY: 82 }, 4800),

  // 史诗级后卫 (85-89)
  createPlayer(12, 'Ruben Dias', POSITIONS.CB, 88, { PAC: 72, SHO: 55, PAS: 68, DRI: 65, DEF: 88, PHY: 84 }, 4200),
  createPlayer(13, 'Marquinhos', POSITIONS.CB, 87, { PAC: 78, SHO: 58, PAS: 70, DRI: 72, DEF: 86, PHY: 80 }, 3900),
  createPlayer(14, 'Kalidou Koulibaly', POSITIONS.CB, 86, { PAC: 76, SHO: 52, PAS: 65, DRI: 68, DEF: 87, PHY: 88 }, 3600),
  createPlayer(15, 'Trent Alexander-Arnold', POSITIONS.RB, 87, { PAC: 76, SHO: 66, PAS: 89, DRI: 80, DEF: 78, PHY: 71 }, 4000),
  createPlayer(16, 'Andrew Robertson', POSITIONS.LB, 86, { PAC: 80, SHO: 58, PAS: 83, DRI: 78, DEF: 82, PHY: 76 }, 3700),

  // 稀有级后卫 (80-84)
  createPlayer(17, 'Joao Cancelo', POSITIONS.RB, 84, { PAC: 82, SHO: 68, PAS: 82, DRI: 84, DEF: 75, PHY: 70 }, 2800),
  createPlayer(18, 'Alphonso Davies', POSITIONS.LB, 83, { PAC: 96, SHO: 62, PAS: 76, DRI: 82, DEF: 76, PHY: 77 }, 2600),
  createPlayer(19, 'Raphael Varane', POSITIONS.CB, 84, { PAC: 82, SHO: 48, PAS: 68, DRI: 70, DEF: 86, PHY: 78 }, 2700),
  createPlayer(20, 'Milan Skriniar', POSITIONS.CB, 83, { PAC: 70, SHO: 50, PAS: 62, DRI: 65, DEF: 85, PHY: 84 }, 2500),

  // 传奇级中场 (90+)
  createPlayer(30, 'Kevin De Bruyne', POSITIONS.CM, 91, { PAC: 76, SHO: 86, PAS: 93, DRI: 88, DEF: 64, PHY: 78 }, 6000),
  createPlayer(31, 'Luka Modrić', POSITIONS.CM, 88, { PAC: 74, SHO: 76, PAS: 89, DRI: 90, DEF: 72, PHY: 65 }, 4500),

  // 史诗级中场 (85-89)
  createPlayer(32, 'N\'Golo Kanté', POSITIONS.CM, 89, { PAC: 77, SHO: 66, PAS: 75, DRI: 82, DEF: 88, PHY: 82 }, 4800),
  createPlayer(33, 'Joshua Kimmich', POSITIONS.CM, 88, { PAC: 70, SHO: 72, PAS: 86, DRI: 84, DEF: 84, PHY: 76 }, 4400),
  createPlayer(34, 'Bruno Fernandes', POSITIONS.CM, 87, { PAC: 74, SHO: 85, PAS: 89, DRI: 84, DEF: 68, PHY: 77 }, 4100),
  createPlayer(35, 'Casemiro', POSITIONS.CM, 86, { PAC: 62, SHO: 72, PAS: 75, DRI: 72, DEF: 87, PHY: 88 }, 3800),
  createPlayer(36, 'Frenkie de Jong', POSITIONS.CM, 85, { PAC: 78, SHO: 70, PAS: 86, DRI: 88, DEF: 76, PHY: 78 }, 3500),

  // 稀有级中场 (80-84)
  createPlayer(37, 'Toni Kroos', POSITIONS.CM, 84, { PAC: 54, SHO: 80, PAS: 91, DRI: 81, DEF: 71, PHY: 68 }, 2900),
  createPlayer(38, 'Fabinho', POSITIONS.CM, 83, { PAC: 68, SHO: 70, PAS: 78, DRI: 75, DEF: 84, PHY: 83 }, 2700),
  createPlayer(39, 'Marco Verratti', POSITIONS.CM, 82, { PAC: 68, SHO: 62, PAS: 86, DRI: 90, DEF: 77, PHY: 61 }, 2500),
  createPlayer(40, 'Rodri', POSITIONS.CM, 84, { PAC: 60, SHO: 68, PAS: 79, DRI: 76, DEF: 82, PHY: 82 }, 2800),

  // 传奇级边锋 (90+)
  createPlayer(50, 'Mohamed Salah', POSITIONS.RW, 90, { PAC: 90, SHO: 87, PAS: 81, DRI: 90, DEF: 45, PHY: 75 }, 5500),
  createPlayer(51, 'Sadio Mané', POSITIONS.LW, 89, { PAC: 91, SHO: 84, PAS: 80, DRI: 89, DEF: 44, PHY: 77 }, 5200),

  // 史诗级边锋 (85-89)
  createPlayer(52, 'Raheem Sterling', POSITIONS.LW, 88, { PAC: 92, SHO: 82, PAS: 78, DRI: 88, DEF: 45, PHY: 63 }, 4600),
  createPlayer(53, 'Serge Gnabry', POSITIONS.RW, 85, { PAC: 88, SHO: 80, PAS: 76, DRI: 83, DEF: 42, PHY: 70 }, 3600),
  createPlayer(54, 'Kingsley Coman', POSITIONS.LW, 85, { PAC: 93, SHO: 75, PAS: 78, DRI: 86, DEF: 38, PHY: 63 }, 3500),
  createPlayer(55, 'Riyad Mahrez', POSITIONS.RW, 86, { PAC: 80, SHO: 82, PAS: 83, DRI: 90, DEF: 36, PHY: 66 }, 3700),

  // 稀有级边锋 (80-84)
  createPlayer(56, 'Marcus Rashford', POSITIONS.LW, 83, { PAC: 93, SHO: 82, PAS: 75, DRI: 83, DEF: 42, PHY: 77 }, 2800),
  createPlayer(57, 'Jadon Sancho', POSITIONS.RW, 84, { PAC: 85, SHO: 78, PAS: 84, DRI: 88, DEF: 38, PHY: 63 }, 2900),
  createPlayer(58, 'Phil Foden', POSITIONS.LW, 82, { PAC: 82, SHO: 79, PAS: 82, DRI: 88, DEF: 56, PHY: 61 }, 2600),

  // 传奇级前锋 (90+)
  createPlayer(70, 'Robert Lewandowski', POSITIONS.ST, 92, { PAC: 78, SHO: 92, PAS: 79, DRI: 86, DEF: 44, PHY: 82 }, 6500),
  createPlayer(71, 'Karim Benzema', POSITIONS.ST, 91, { PAC: 77, SHO: 88, PAS: 83, DRI: 87, DEF: 40, PHY: 78 }, 6000),
  createPlayer(72, 'Harry Kane', POSITIONS.ST, 90, { PAC: 68, SHO: 91, PAS: 83, DRI: 82, DEF: 47, PHY: 83 }, 5800),

  // 史诗级前锋 (85-89)
  createPlayer(73, 'Romelu Lukaku', POSITIONS.ST, 88, { PAC: 82, SHO: 85, PAS: 75, DRI: 77, DEF: 39, PHY: 90 }, 4700),
  createPlayer(74, 'Luis Suárez', POSITIONS.ST, 87, { PAC: 72, SHO: 87, PAS: 80, DRI: 86, DEF: 46, PHY: 80 }, 4300),
  createPlayer(75, 'Ciro Immobile', POSITIONS.ST, 86, { PAC: 84, SHO: 88, PAS: 72, DRI: 80, DEF: 38, PHY: 76 }, 3900),
  createPlayer(76, 'Erling Haaland', POSITIONS.ST, 88, { PAC: 89, SHO: 91, PAS: 65, DRI: 80, DEF: 45, PHY: 87 }, 4800),

  // 稀有级前锋 (80-84)
  createPlayer(77, 'Lautaro Martínez', POSITIONS.ST, 84, { PAC: 86, SHO: 84, PAS: 72, DRI: 82, DEF: 42, PHY: 80 }, 3000),
  createPlayer(78, 'Timo Werner', POSITIONS.ST, 82, { PAC: 93, SHO: 82, PAS: 73, DRI: 79, DEF: 34, PHY: 76 }, 2700),
  createPlayer(79, 'Duván Zapata', POSITIONS.ST, 81, { PAC: 82, SHO: 82, PAS: 68, DRI: 75, DEF: 40, PHY: 85 }, 2500),

  // 优秀级球员 (75-79)
  createPlayer(100, 'Edouard Mendy', POSITIONS.GK, 78, { PAC: 56, SHO: 50, PAS: 68, DRI: 65, DEF: 45, PHY: 78 }, 1500),
  createPlayer(101, 'Ben White', POSITIONS.CB, 77, { PAC: 74, SHO: 48, PAS: 65, DRI: 68, DEF: 76, PHY: 72 }, 1400),
  createPlayer(102, 'Reece James', POSITIONS.RB, 79, { PAC: 78, SHO: 72, PAS: 78, DRI: 76, DEF: 74, PHY: 75 }, 1600),
  createPlayer(103, 'Declan Rice', POSITIONS.CM, 79, { PAC: 68, SHO: 65, PAS: 74, DRI: 72, DEF: 80, PHY: 80 }, 1700),
  createPlayer(104, 'Mason Mount', POSITIONS.CM, 78, { PAC: 75, SHO: 76, PAS: 80, DRI: 82, DEF: 62, PHY: 68 }, 1600),
  createPlayer(105, 'Gabriel Jesus', POSITIONS.ST, 79, { PAC: 88, SHO: 80, PAS: 76, DRI: 84, DEF: 38, PHY: 73 }, 1800),

  // 普通级球员 (60-74)
  createPlayer(200, 'Aaron Ramsdale', POSITIONS.GK, 72, { PAC: 52, SHO: 48, PAS: 62, DRI: 60, DEF: 42, PHY: 72 }, 800),
  createPlayer(201, 'Takehiro Tomiyasu', POSITIONS.RB, 74, { PAC: 72, SHO: 50, PAS: 68, DRI: 70, DEF: 75, PHY: 74 }, 900),
  createPlayer(202, 'Gabriel Magalhães', POSITIONS.CB, 73, { PAC: 68, SHO: 45, PAS: 60, DRI: 62, DEF: 78, PHY: 80 }, 850),
  createPlayer(203, 'Thomas Partey', POSITIONS.CM, 74, { PAC: 70, SHO: 72, PAS: 76, DRI: 74, DEF: 78, PHY: 82 }, 950),
  createPlayer(204, 'Emile Smith Rowe', POSITIONS.CM, 72, { PAC: 76, SHO: 72, PAS: 76, DRI: 80, DEF: 54, PHY: 62 }, 850),
  createPlayer(205, 'Bukayo Saka', POSITIONS.RW, 75, { PAC: 82, SHO: 74, PAS: 76, DRI: 80, DEF: 48, PHY: 65 }, 1000),
  createPlayer(206, 'Eddie Nketiah', POSITIONS.ST, 70, { PAC: 82, SHO: 74, PAS: 65, DRI: 72, DEF: 35, PHY: 68 }, 750)
];

/**
 * 初始球队球员（游戏开始时的默认阵容）
 */
export const INITIAL_SQUAD = [
  createPlayer(300, 'David Martinez', POSITIONS.GK, 68, { PAC: 50, SHO: 45, PAS: 58, DRI: 55, DEF: 40, PHY: 68 }, 500),
  createPlayer(301, 'Lucas Silva', POSITIONS.LB, 65, { PAC: 68, SHO: 48, PAS: 62, DRI: 65, DEF: 68, PHY: 66 }, 450),
  createPlayer(302, 'Marco Rossi', POSITIONS.CB, 67, { PAC: 62, SHO: 42, PAS: 55, DRI: 58, DEF: 72, PHY: 74 }, 480),
  createPlayer(303, 'Tom Anderson', POSITIONS.CB, 66, { PAC: 60, SHO: 40, PAS: 52, DRI: 56, DEF: 70, PHY: 72 }, 470),
  createPlayer(304, 'James Walker', POSITIONS.RB, 64, { PAC: 70, SHO: 50, PAS: 60, DRI: 64, DEF: 66, PHY: 65 }, 440),
  createPlayer(305, 'Alex Johnson', POSITIONS.LM, 66, { PAC: 72, SHO: 62, PAS: 68, DRI: 70, DEF: 50, PHY: 60 }, 460),
  createPlayer(306, 'Michael Brown', POSITIONS.CM, 67, { PAC: 64, SHO: 65, PAS: 70, DRI: 68, DEF: 66, PHY: 70 }, 480),
  createPlayer(307, 'Daniel White', POSITIONS.RM, 65, { PAC: 74, SHO: 60, PAS: 66, DRI: 72, DEF: 48, PHY: 58 }, 450),
  createPlayer(308, 'Chris Taylor', POSITIONS.LW, 68, { PAC: 76, SHO: 68, PAS: 64, DRI: 74, DEF: 42, PHY: 62 }, 500),
  createPlayer(309, 'Robert Miller', POSITIONS.ST, 69, { PAC: 72, SHO: 72, PAS: 60, DRI: 68, DEF: 38, PHY: 70 }, 520),
  createPlayer(310, 'Kevin Davis', POSITIONS.RW, 66, { PAC: 75, SHO: 64, PAS: 62, DRI: 70, DEF: 40, PHY: 60 }, 460)
];

/**
 * 根据位置筛选球员
 * @param {Array} players - 球员数组
 * @param {string} position - 位置
 * @returns {Array} 筛选后的球员数组
 */
export function filterPlayersByPosition(players, position) {
  return players.filter(player => player.position === position);
}

/**
 * 根据评分范围筛选球员
 * @param {Array} players - 球员数组
 * @param {number} minRating - 最小评分
 * @param {number} maxRating - 最大评分
 * @returns {Array} 筛选后的球员数组
 */
export function filterPlayersByRating(players, minRating, maxRating) {
  return players.filter(player => player.rating >= minRating && player.rating <= maxRating);
}

/**
 * 根据价格范围筛选球员
 * @param {Array} players - 球员数组
 * @param {number} maxPrice - 最大价格
 * @returns {Array} 筛选后的球员数组
 */
export function filterPlayersByPrice(players, maxPrice) {
  return players.filter(player => player.price <= maxPrice);
}

/**
 * 随机获取球员
 * @param {number} count - 数量
 * @returns {Array} 随机球员数组
 */
export function getRandomPlayers(count) {
  const shuffled = [...PLAYER_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export default {
  PLAYER_POOL,
  INITIAL_SQUAD,
  filterPlayersByPosition,
  filterPlayersByRating,
  filterPlayersByPrice,
  getRandomPlayers
};
