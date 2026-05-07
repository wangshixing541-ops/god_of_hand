/**
 * 游戏常量配置文件
 * 包含所有游戏中使用的常量、配置项、颜色、尺寸等
 */

// 颜色配置 - 参考 Figma 设计稿
export const COLORS = {
  // 主色调
  PRIMARY_DARK: '#101410',      // 深色背景
  PRIMARY_GOLD: '#C99F50',      // 金色（按钮、强调）
  PRIMARY_CYAN: '#00EEFF',      // 青色（高亮、购买按钮）
  SOFT_WHITE: 'softwhite',      // 柔白色

  // 背景色
  BG_DARK: '#101410',
  BG_FIELD: '#1a4d2e',          // 球场绿色
  BG_CARD: '#1a1a1a',           // 卡片背景

  // 文字颜色
  TEXT_WHITE: '#FFFFFF',
  TEXT_GOLD: '#C99F50',
  TEXT_GRAY: '#999999',
  TEXT_DARK: '#333333',

  // 评分颜色
  RATING_GOLD: '#FFD700',       // 85+ 金色
  RATING_SILVER: '#C0C0C0',     // 75-84 银色
  RATING_BRONZE: '#CD7F32',     // 65-74 铜色
  RATING_COMMON: '#808080',     // <65 普通

  // 按钮颜色
  BTN_PRIMARY: '#C99F50',       // 主按钮（金色）
  BTN_SECONDARY: '#00EEFF',     // 次要按钮（青色）
  BTN_DARK: '#1a1a1a',          // 深色按钮
  BTN_DISABLED: '#666666',      // 禁用状态

  // 状态颜色
  SUCCESS: '#4CAF50',
  WARNING: '#FFC107',
  ERROR: '#F44336',
  INFO: '#2196F3'
};

// 字体配置
export const FONTS = {
  // 标题字体 - DIN Alternate Bold
  TITLE: 'DIN Alternate Bold, Arial, sans-serif',
  TITLE_SIZE_LARGE: 24,
  TITLE_SIZE_MEDIUM: 20,
  TITLE_SIZE_SMALL: 16,

  // 正文字体 - PingFang SC Regular
  BODY: 'PingFang SC, Microsoft YaHei, sans-serif',
  BODY_SIZE_LARGE: 16,
  BODY_SIZE_MEDIUM: 14,
  BODY_SIZE_SMALL: 12,

  // 数字字体
  NUMBER: 'DIN Alternate Bold, Arial, sans-serif'
};

// 圆角配置
export const RADIUS = {
  CARD: 12,      // 卡片圆角
  BUTTON: 8,     // 按钮圆角
  SMALL: 4       // 小圆角
};

// 间距配置
export const SPACING = {
  UNIT_4: 4,
  UNIT_8: 8,
  UNIT_16: 16,
  PAGE_MARGIN: 16,
  CARD_PADDING: 12
};

// 屏幕尺寸（会在运行时更新）
export let SCREEN = {
  WIDTH: 375,
  HEIGHT: 812,
  SCALE: 1
};

// 更新屏幕尺寸
export function updateScreenSize(width, height) {
  SCREEN.WIDTH = width;
  SCREEN.HEIGHT = height;
  SCREEN.SCALE = width / 375; // 以 375 为基准
}

// 场景类型
export const SCENES = {
  LOGIN: 'login',
  SERVER_SELECT: 'server_select',
  TEAM_NAME: 'team_name',
  ANNOUNCEMENT: 'announcement',
  MAIN_HOME: 'main_home',
  HOME: 'home',
  SQUAD: 'squad',
  NEW_SQUAD: 'new_squad',
  TRANSFER: 'transfer',
  SCHEDULE: 'schedule',
  MATCH: 'match',
  PROFILE: 'profile'
};

// 球员位置
export const POSITIONS = {
  GK: 'GK',   // 门将
  LB: 'LB',   // 左后卫
  CB: 'CB',   // 中后卫
  RB: 'RB',   // 右后卫
  LM: 'LM',   // 左中场
  CM: 'CM',   // 中中场
  RM: 'RM',   // 右中场
  LW: 'LW',   // 左边锋
  ST: 'ST',   // 前锋
  RW: 'RW'    // 右边锋
};

// 球员位置中文名
export const POSITION_NAMES = {
  GK: '门将',
  LB: '左后卫',
  CB: '中后卫',
  RB: '右后卫',
  LM: '左中场',
  CM: '中中场',
  RM: '右中场',
  LW: '左边锋',
  ST: '前锋',
  RW: '右边锋'
};

// 阵型配置 (4-3-3)
export const FORMATION_433 = {
  name: '4-3-3',
  positions: [
    { pos: 'GK', x: 0.5, y: 0.9 },      // 门将
    { pos: 'LB', x: 0.15, y: 0.7 },     // 左后卫
    { pos: 'CB', x: 0.35, y: 0.75 },    // 左中后卫
    { pos: 'CB', x: 0.65, y: 0.75 },    // 右中后卫
    { pos: 'RB', x: 0.85, y: 0.7 },     // 右后卫
    { pos: 'LM', x: 0.2, y: 0.45 },     // 左中场
    { pos: 'CM', x: 0.5, y: 0.5 },      // 中中场
    { pos: 'RM', x: 0.8, y: 0.45 },     // 右中场
    { pos: 'LW', x: 0.15, y: 0.2 },     // 左边锋
    { pos: 'ST', x: 0.5, y: 0.15 },     // 前锋
    { pos: 'RW', x: 0.85, y: 0.2 }      // 右边锋
  ]
};

// 游戏配置
export const GAME_CONFIG = {
  // 初始金币
  INITIAL_GOLD: 1500,

  // 初始战力
  INITIAL_POWER: 500,

  // 转会市场
  MARKET_REFRESH_TIME: 300,  // 刷新时间（秒）
  MARKET_PLAYER_COUNT: 6,    // 市场球员数量

  // 赛季配置
  SEASON_ROUNDS: 10,         // 赛季轮次
  TEAMS_COUNT: 8,            // 球队数量

  // 奖励等级
  REWARD_TIERS: [
    { rank: 1, reward: 'legendary', icon: '🏆' },
    { rank: 2, reward: 'epic', icon: '🥈' },
    { rank: 3, reward: 'rare', icon: '🥉' },
    { rank: 4, reward: 'uncommon', icon: '🎖️' }
  ],

  // 广告奖励
  AD_REWARD_GOLD: 100,
  AD_REWARD_PLAYER: true
};

// 球员评分等级
export const RATING_TIERS = {
  LEGENDARY: { min: 90, max: 99, color: COLORS.RATING_GOLD, name: '传奇' },
  EPIC: { min: 85, max: 89, color: COLORS.RATING_GOLD, name: '史诗' },
  RARE: { min: 80, max: 84, color: COLORS.RATING_SILVER, name: '稀有' },
  UNCOMMON: { min: 75, max: 79, color: COLORS.RATING_BRONZE, name: '优秀' },
  COMMON: { min: 60, max: 74, color: COLORS.RATING_COMMON, name: '普通' }
};

// 获取评分等级
export function getRatingTier(rating) {
  if (rating >= 90) return RATING_TIERS.LEGENDARY;
  if (rating >= 85) return RATING_TIERS.EPIC;
  if (rating >= 80) return RATING_TIERS.RARE;
  if (rating >= 75) return RATING_TIERS.UNCOMMON;
  return RATING_TIERS.COMMON;
}

// 球员属性
export const PLAYER_ATTRIBUTES = {
  PAC: 'PAC',  // 速度
  SHO: 'SHO',  // 射门
  PAS: 'PAS',  // 传球
  DRI: 'DRI',  // 盘带
  DEF: 'DEF',  // 防守
  PHY: 'PHY'   // 身体
};

// 球员属性中文名
export const ATTRIBUTE_NAMES = {
  PAC: '速度',
  SHO: '射门',
  PAS: '传球',
  DRI: '盘带',
  DEF: '防守',
  PHY: '身体'
};

// 导航栏配置
export const NAV_ITEMS = [
  { id: 'squad', icon: '⚽', label: '阵容', scene: SCENES.SQUAD },
  { id: 'transfer', icon: '💰', label: '转会', scene: SCENES.TRANSFER },
  { id: 'home', icon: '🏠', label: '主页', scene: SCENES.HOME },
  { id: 'schedule', icon: '📅', label: '赛程', scene: SCENES.SCHEDULE },
  { id: 'profile', icon: '👤', label: '我的', scene: SCENES.PROFILE }
];

// 事件类型
export const EVENTS = {
  SCENE_CHANGE: 'scene_change',
  PLAYER_SELECTED: 'player_selected',
  PLAYER_BOUGHT: 'player_bought',
  MATCH_START: 'match_start',
  MATCH_END: 'match_end',
  GOLD_CHANGED: 'gold_changed',
  POWER_CHANGED: 'power_changed',
  NOTIFICATION: 'notification'
};

// 通知类型
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning'
};

// 动画配置
export const ANIMATION = {
  DURATION_FAST: 200,
  DURATION_NORMAL: 300,
  DURATION_SLOW: 500,
  EASING: 'ease-in-out'
};

// 触摸区域最小尺寸
export const TOUCH_MIN_SIZE = 44;

// Z-Index 层级
export const Z_INDEX = {
  BACKGROUND: 0,
  CONTENT: 10,
  NAVIGATION: 100,
  MODAL: 1000,
  NOTIFICATION: 2000,
  LOADING: 3000
};

export default {
  COLORS,
  FONTS,
  RADIUS,
  SPACING,
  SCREEN,
  SCENES,
  POSITIONS,
  POSITION_NAMES,
  FORMATION_433,
  GAME_CONFIG,
  RATING_TIERS,
  PLAYER_ATTRIBUTES,
  ATTRIBUTE_NAMES,
  NAV_ITEMS,
  EVENTS,
  NOTIFICATION_TYPES,
  ANIMATION,
  TOUCH_MIN_SIZE,
  Z_INDEX,
  updateScreenSize,
  getRatingTier
};
