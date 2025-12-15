const style = document.createElement('style');
style.textContent = `
  .snowflake {
    position: fixed;
    top: -50px;
    background: white;
    border-radius: 50%;
    opacity: 0.6-0.9; /* 雪花透明度随机 */
    pointer-events: none; /* 避免遮挡页面交互 */
    animation: snowfall linear infinite; /* 线性下落，无限循环 */
  }
  @keyframes snowfall {
    to {
      transform: translateY(100vh) translateX(20px); /* 下落到底部+轻微左右偏移 */
      opacity: 0; /* 落地后消失 */
    }
  }
`;
document.head.appendChild(style);

// 雪花配置参数（可调整数量、大小、速度）
const SNOW_COUNT = 120; // 雪花总数
const MAX_SIZE = 8; // 最大雪花尺寸(px)
const MIN_SIZE = 2; // 最小雪花尺寸(px)
const MAX_SPEED = 20; // 最大下落速度(s)
const MIN_SPEED = 8; // 最小下落速度(s)

// 创建单个雪花
function createSnowflake() {
  const snow = document.createElement('div');
  snow.classList.add('snowflake');
  
  // 随机雪花尺寸
  const size = Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE;
  snow.style.width = `${size}px`;
  snow.style.height = `${size}px`;
  
  // 随机初始位置（水平方向）
  const startLeft = Math.random() * window.innerWidth;
  snow.style.left = `${startLeft}px`;
  
  // 随机下落速度和延迟（增加层次感）
  const fallSpeed = Math.random() * (MAX_SPEED - MIN_SPEED) + MIN_SPEED;
  const delay = Math.random() * 5; // 0-5s延迟，避免同时开始
  snow.style.animationDuration = `${fallSpeed}s`;
  snow.style.animationDelay = `${delay}s`;
  
  // 随机透明度
  snow.style.opacity = Math.random() * 0.3 + 0.6;
  
  document.body.appendChild(snow);
  
  // 雪花落地后移除（避免DOM堆积）
  setTimeout(() => {
    snow.remove();
  }, (fallSpeed + delay) * 1000);
}

// 批量创建雪花 + 循环生成（持续下雪）
function startSnowfall() {
  // 初始生成一批雪花
  for (let i = 0; i < SNOW_COUNT; i++) {
    createSnowflake();
  }
  
  // 每3秒补充一批雪花（保持持续效果）
  setInterval(() => {
    for (let i = 0; i < SNOW_COUNT / 5; i++) {
      createSnowflake();
    }
  }, 3000);
}

// 窗口大小变化时，重新调整雪花范围（避免空白）
window.addEventListener('resize', () => {
  // 清除现有雪花，重新生成（简化处理）
  document.querySelectorAll('.snowflake').forEach(snow => snow.remove());
  startSnowfall();
});

// 页面加载完成后开始下雪
window.addEventListener('load', startSnowfall)