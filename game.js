/**
 * 上帝之手 - God of Hand
 * 抖音小游戏入口文件
 *
 * 开发文档: https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/introduction
 */

console.log('==============================================');
console.log('  上帝之手 - God of Hand');
console.log('  足球经理小游戏');
console.log('  Version: 1.0.0');
console.log('==============================================');

// 导入主游戏模块
import game from './main.js';

// 游戏已在 main.js 中自动初始化和启动
console.log('游戏启动成功！');

// 监听小游戏显示
tt.onShow(() => {
  console.log('游戏进入前台');
});

// 监听小游戏隐藏
tt.onHide(() => {
  console.log('游戏进入后台');
});

// 监听小游戏错误
tt.onError((error) => {
  console.error('游戏错误:', error);
});

// 导出游戏实例供外部访问
export default game;
