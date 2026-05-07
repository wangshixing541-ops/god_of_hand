/**
 * 通用工具函数库
 * 提供各种辅助功能函数
 */

/**
 * 生成唯一ID
 * @returns {string} 唯一标识符
 */
export function generateId() {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 深拷贝对象
 * @param {*} obj - 要拷贝的对象
 * @returns {*} 拷贝后的对象
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  const clonedObj = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
}

/**
 * 格式化数字（添加千分位）
 * @param {number} num - 数字
 * @returns {string} 格式化后的字符串
 */
export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * 格式化金币显示
 * @param {number} gold - 金币数量
 * @returns {string} 格式化后的金币字符串
 */
export function formatGold(gold) {
  if (gold >= 1000000) {
    return `${(gold / 1000000).toFixed(1)}M`;
  }
  if (gold >= 1000) {
    return `${(gold / 1000).toFixed(1)}K`;
  }
  return gold.toString();
}

/**
 * 随机整数
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 随机整数
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 随机浮点数
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 随机浮点数
 */
export function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * 从数组中随机选择一个元素
 * @param {Array} arr - 数组
 * @returns {*} 随机元素
 */
export function randomChoice(arr) {
  return arr[randomInt(0, arr.length - 1)];
}

/**
 * 打乱数组
 * @param {Array} arr - 数组
 * @returns {Array} 打乱后的数组
 */
export function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 限制数值范围
 * @param {number} value - 值
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 限制后的值
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * 线性插值
 * @param {number} start - 起始值
 * @param {number} end - 结束值
 * @param {number} t - 插值系数 (0-1)
 * @returns {number} 插值结果
 */
export function lerp(start, end, t) {
  return start + (end - start) * t;
}

/**
 * 缓动函数 - ease in out
 * @param {number} t - 时间系数 (0-1)
 * @returns {number} 缓动后的值
 */
export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

/**
 * 检测点是否在矩形内
 * @param {number} x - 点X坐标
 * @param {number} y - 点Y坐标
 * @param {Object} rect - 矩形 {x, y, width, height}
 * @returns {boolean} 是否在矩形内
 */
export function isPointInRect(x, y, rect) {
  return x >= rect.x &&
         x <= rect.x + rect.width &&
         y >= rect.y &&
         y <= rect.y + rect.height;
}

/**
 * 检测点是否在圆形内
 * @param {number} x - 点X坐标
 * @param {number} y - 点Y坐标
 * @param {Object} circle - 圆形 {x, y, radius}
 * @returns {boolean} 是否在圆形内
 */
export function isPointInCircle(x, y, circle) {
  const dx = x - circle.x;
  const dy = y - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

/**
 * 计算两点距离
 * @param {number} x1 - 点1 X坐标
 * @param {number} y1 - 点1 Y坐标
 * @param {number} x2 - 点2 X坐标
 * @param {number} y2 - 点2 Y坐标
 * @returns {number} 距离
 */
export function distance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * 绘制圆角矩形路径
 * @param {CanvasRenderingContext2D} ctx - Canvas上下文
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {number} width - 宽度
 * @param {number} height - 高度
 * @param {number} radius - 圆角半径
 */
export function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * 绘制文本（支持自动换行）
 * @param {CanvasRenderingContext2D} ctx - Canvas上下文
 * @param {string} text - 文本内容
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {number} maxWidth - 最大宽度
 * @param {number} lineHeight - 行高
 */
export function drawText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split('');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i];
    const metrics = ctx.measureText(testLine);

    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

/**
 * 格式化时间（秒转为 MM:SS）
 * @param {number} seconds - 秒数
 * @returns {string} 格式化后的时间
 */
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * 延迟执行
 * @param {number} ms - 延迟毫秒数
 * @returns {Promise} Promise对象
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 节流函数
 * @param {Function} func - 要节流的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} 节流后的函数
 */
export function throttle(func, wait) {
  let timeout = null;
  let previous = 0;

  return function(...args) {
    const now = Date.now();
    const remaining = wait - (now - previous);

    if (remaining <= 0) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(this, args);
    } else if (!timeout) {
      timeout = setTimeout(() => {
        previous = Date.now();
        timeout = null;
        func.apply(this, args);
      }, remaining);
    }
  };
}

/**
 * 防抖函数
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
export function debounce(func, wait) {
  let timeout = null;

  return function(...args) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}

/**
 * 计算球员战力
 * @param {Object} player - 球员对象
 * @returns {number} 战力值
 */
export function calculatePlayerPower(player) {
  const { rating, attributes } = player;
  const attrSum = Object.values(attributes).reduce((sum, val) => sum + val, 0);
  return Math.floor(rating * 10 + attrSum / 6);
}

/**
 * 计算球队总战力
 * @param {Array} players - 球员数组
 * @returns {number} 总战力
 */
export function calculateTeamPower(players) {
  return players.reduce((sum, player) => {
    return sum + (player ? calculatePlayerPower(player) : 0);
  }, 0);
}

/**
 * 生成随机球员名字
 * @returns {string} 球员名字
 */
export function generatePlayerName() {
  const firstNames = [
    'Cristiano', 'Lionel', 'Neymar', 'Kylian', 'Mohamed',
    'Kevin', 'Robert', 'Luka', 'Sergio', 'Virgil',
    'Sadio', 'Harry', 'Raheem', 'Paul', 'Eden'
  ];

  const lastNames = [
    'Ronaldo', 'Messi', 'Junior', 'Mbappé', 'Salah',
    'De Bruyne', 'Lewandowski', 'Modrić', 'Ramos', 'van Dijk',
    'Mané', 'Kane', 'Sterling', 'Pogba', 'Hazard'
  ];

  return `${randomChoice(firstNames)} ${randomChoice(lastNames)}`;
}

/**
 * 生成随机球队名
 * @returns {string} 球队名
 */
export function generateTeamName() {
  const cities = [
    'Manchester', 'Liverpool', 'Barcelona', 'Madrid', 'Munich',
    'Paris', 'Milan', 'London', 'Turin', 'Rome'
  ];

  const suffixes = [
    'United', 'City', 'FC', 'Athletic', 'Rovers',
    'Wanderers', 'Town', 'Rangers', 'Hotspur', 'Palace'
  ];

  return `${randomChoice(cities)} ${randomChoice(suffixes)}`;
}

/**
 * 颜色转换：十六进制转 RGBA
 * @param {string} hex - 十六进制颜色
 * @param {number} alpha - 透明度 (0-1)
 * @returns {string} RGBA颜色字符串
 */
export function hexToRgba(hex, alpha = 1) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * 创建渐变色
 * @param {CanvasRenderingContext2D} ctx - Canvas上下文
 * @param {number} x0 - 起始X
 * @param {number} y0 - 起始Y
 * @param {number} x1 - 结束X
 * @param {number} y1 - 结束Y
 * @param {Array} colors - 颜色数组 [{offset, color}]
 * @returns {CanvasGradient} 渐变对象
 */
export function createGradient(ctx, x0, y0, x1, y1, colors) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  colors.forEach(({ offset, color }) => {
    gradient.addColorStop(offset, color);
  });
  return gradient;
}

/**
 * 震动反馈
 * @param {string} type - 震动类型 ('light', 'medium', 'heavy')
 */
export function vibrate(type = 'light') {
  if (typeof tt !== 'undefined' && tt.vibrateShort) {
    tt.vibrateShort({ type });
  }
}

/**
 * 播放音效
 * @param {string} soundName - 音效名称
 */
export function playSound(soundName) {
  // 音效播放逻辑（需要配合音频管理器）
  console.log(`Playing sound: ${soundName}`);
}

/**
 * 显示Toast提示
 * @param {string} message - 提示信息
 * @param {string} type - 类型 ('success', 'error', 'info')
 */
export function showToast(message, type = 'info') {
  if (typeof tt !== 'undefined' && tt.showToast) {
    tt.showToast({
      title: message,
      icon: type === 'success' ? 'success' : 'none',
      duration: 2000
    });
  }
}

export default {
  generateId,
  deepClone,
  formatNumber,
  formatGold,
  randomInt,
  randomFloat,
  randomChoice,
  shuffle,
  clamp,
  lerp,
  easeInOut,
  isPointInRect,
  isPointInCircle,
  distance,
  roundRect,
  drawText,
  formatTime,
  delay,
  throttle,
  debounce,
  calculatePlayerPower,
  calculateTeamPower,
  generatePlayerName,
  generateTeamName,
  hexToRgba,
  createGradient,
  vibrate,
  playSound,
  showToast
};
