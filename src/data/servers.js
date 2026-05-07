/**
 * 服务器数据配置
 * 定义服务器列表和状态
 */

/**
 * 服务器状态
 */
export const SERVER_STATUS = {
  NEW: 'new',           // 新开
  HOT: 'hot',          // 火爆
  MAINTENANCE: 'maintenance',  // 维护
  PREVIEW: 'preview'   // 预告
};

/**
 * 服务器状态中文名
 */
export const SERVER_STATUS_NAMES = {
  [SERVER_STATUS.NEW]: '新开',
  [SERVER_STATUS.HOT]: '火爆',
  [SERVER_STATUS.MAINTENANCE]: '维护',
  [SERVER_STATUS.PREVIEW]: '预告'
};

/**
 * 服务器状态颜色
 */
export const SERVER_STATUS_COLORS = {
  [SERVER_STATUS.NEW]: '#00FF00',      // 绿色
  [SERVER_STATUS.HOT]: '#FF0000',      // 红色
  [SERVER_STATUS.MAINTENANCE]: '#808080', // 灰色
  [SERVER_STATUS.PREVIEW]: '#FFA500'   // 橙色
};

/**
 * 中国城市列表（用于随机球队名）
 */
export const CHINESE_CITIES = [
  '北京', '上海', '广州', '深圳', '成都', '杭州', '重庆', '武汉',
  '西安', '苏州', '天津', '南京', '长沙', '郑州', '东莞', '青岛',
  '沈阳', '宁波', '昆明', '大连', '厦门', '合肥', '佛山', '福州',
  '哈尔滨', '济南', '温州', '长春', '石家庄', '常州', '泉州', '南宁',
  '贵阳', '南昌', '南通', '金华', '徐州', '太原', '嘉兴', '烟台',
  '惠州', '保定', '台州', '中山', '绍兴', '乌鲁木齐', '潍坊', '兰州'
];

/**
 * 球员姓氏列表（用于随机球队名）
 */
export const PLAYER_SURNAMES = [
  '罗纳尔多', '梅西', '内马尔', '姆巴佩', '萨拉赫',
  '德布劳内', '莱万多夫斯基', '莫德里奇', '拉莫斯', '范迪克',
  '马内', '凯恩', '斯特林', '博格巴', '阿扎尔',
  '本泽马', '苏亚雷斯', '格列兹曼', '坎特', '诺伊尔',
  '库尔图瓦', '阿利松', '德赫亚', '特尔施特根', '奥布拉克'
];

/**
 * 生成服务器列表
 * @param {number} count - 服务器数量
 * @returns {Array} 服务器列表
 */
export function generateServers(count = 1447) {
  const servers = [];

  for (let i = 1; i <= count; i++) {
    let status;

    // 最新的服务器为新开
    if (i === count) {
      status = SERVER_STATUS.NEW;
    }
    // 最后10个服务器为预告
    else if (i > count - 10 && i < count) {
      status = SERVER_STATUS.PREVIEW;
    }
    // 随机分配其他状态
    else {
      const rand = Math.random();
      if (rand < 0.7) {
        status = SERVER_STATUS.HOT;
      } else if (rand < 0.95) {
        status = SERVER_STATUS.NEW;
      } else {
        status = SERVER_STATUS.MAINTENANCE;
      }
    }

    servers.push({
      id: i,
      name: `金球${i}服`,
      status: status,
      openTime: Date.now() - (count - i) * 24 * 60 * 60 * 1000 // 每天开一个新服
    });
  }

  return servers;
}

/**
 * 获取推荐服务器（最新的可用服务器）
 * @param {Array} servers - 服务器列表
 * @returns {Object} 推荐服务器
 */
export function getRecommendedServer(servers) {
  // 找到最新的非维护、非预告服务器
  for (let i = servers.length - 1; i >= 0; i--) {
    const server = servers[i];
    if (server.status !== SERVER_STATUS.MAINTENANCE &&
        server.status !== SERVER_STATUS.PREVIEW) {
      return server;
    }
  }

  return servers[servers.length - 1];
}

/**
 * 生成随机球队名称
 * @returns {string} 球队名称
 */
export function generateRandomTeamName() {
  const city = CHINESE_CITIES[Math.floor(Math.random() * CHINESE_CITIES.length)];
  const surname = PLAYER_SURNAMES[Math.floor(Math.random() * PLAYER_SURNAMES.length)];
  return `${city}${surname}`;
}

/**
 * 检查球队名称是否可用
 * @param {string} name - 球队名称
 * @param {Array} existingNames - 已存在的名称列表
 * @returns {boolean} 是否可用
 */
export function isTeamNameAvailable(name, existingNames = []) {
  // 检查长度
  if (name.length < 2 || name.length > 12) {
    return false;
  }

  // 检查是否重复
  if (existingNames.includes(name)) {
    return false;
  }

  return true;
}

/**
 * 游戏公告数据
 */
export const GAME_ANNOUNCEMENTS = [
  {
    id: 1,
    title: '欢迎来到上帝之手！',
    content: '感谢您选择《上帝之手》足球经理游戏！在这里，您将体验真实的足球经理生涯，组建您的梦之队，征战各大赛事！',
    date: '2026-05-06',
    important: true
  },
  {
    id: 2,
    title: '新服开启公告',
    content: '金球1447服今日正式开启！新服福利大放送，首充双倍，登录即送传奇球员卡包！',
    date: '2026-05-06',
    important: true
  },
  {
    id: 3,
    title: '游戏玩法说明',
    content: '1. 通过转会市场购买球员\n2. 合理安排阵容提升战力\n3. 参加比赛赢取奖励\n4. 不断提升球队实力',
    date: '2026-05-05',
    important: false
  },
  {
    id: 4,
    title: '健康游戏公告',
    content: '抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。',
    date: '2026-05-01',
    important: false
  }
];

export default {
  SERVER_STATUS,
  SERVER_STATUS_NAMES,
  SERVER_STATUS_COLORS,
  CHINESE_CITIES,
  PLAYER_SURNAMES,
  generateServers,
  getRecommendedServer,
  generateRandomTeamName,
  isTeamNameAvailable,
  GAME_ANNOUNCEMENTS
};
