// 获取 Canvas 元素和 2D 绘图上下文
const canvas = document.getElementById('rain')
const ctx = canvas.getContext('2d')

// 初始化默认配置
let config = {
  color: '#0F0', // 默认颜色
  charSet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()', // 默认字符集
  speed: 30, // 默认速度
  fontSize: 16, // 默认字体大小
  density: 2, // 默认字符密度
}

// 设置 canvas 大小为屏幕大小
canvas.width = window.innerWidth
canvas.height = window.innerHeight

// 根据屏幕宽度和字体大小计算列数
const updateCanvasSettings = () => {
  // 根据字体大小和密度调整列数
  const spacing = config.fontSize / config.density // 字符间隔
  const columns = Math.floor(canvas.width / spacing) // 计算列数
  return columns
}

// 计算列数和初始化
let columns = updateCanvasSettings()

// 用于存储每一列的“雨滴”位置
let drops = Array(columns).fill(0)

// 获取配置面板的 DOM 元素
const colorPicker = document.getElementById('color-picker')
const charSetSelect = document.getElementById('char-set')
const speedRange = document.getElementById('speed-range')
const fontSizeRange = document.getElementById('font-size-range')
const densityRange = document.getElementById('density-range')
const speedValue = document.getElementById('speed-value')
const fontSizeValue = document.getElementById('font-size-value')
const densityValue = document.getElementById('density-value')

// 监听配置面板的变化
colorPicker.addEventListener('input', (e) => {
  config.color = e.target.value
})

charSetSelect.addEventListener('change', (e) => {
  config.charSet = e.target.value
})

speedRange.addEventListener('input', (e) => {
  config.speed = parseInt(e.target.value)
  speedValue.textContent = config.speed
})

fontSizeRange.addEventListener('input', (e) => {
  config.fontSize = parseInt(e.target.value)
  fontSizeValue.textContent = config.fontSize
  // 更新列数和字符间隔
  columns = updateCanvasSettings()
  drops = Array(columns).fill(0) // 重新初始化每列的雨滴位置
})

densityRange.addEventListener('input', (e) => {
  config.density = parseInt(e.target.value)
  densityValue.textContent = config.density
  // 更新列数和字符间隔
  columns = updateCanvasSettings()
  drops = Array(columns).fill(0) // 重新初始化每列的雨滴位置
})

// 绘制代码雨的函数
function draw() {
  // 设置背景色和透明度
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // 设置字符颜色
  ctx.fillStyle = config.color
  ctx.font = `${config.fontSize}px monospace`

  // 计算字符间隔
  const spacing = config.fontSize / config.density

  // 循环绘制每一列的字符
  for (let i = 0; i < columns; i++) {
    const char = config.charSet[Math.floor(Math.random() * config.charSet.length)]
    ctx.fillText(char, i * spacing, drops[i] * config.fontSize)

    // 更新每一列的雨滴位置
    if (drops[i] * config.fontSize > canvas.height || Math.random() > 0.975) {
      drops[i] = 0
    }
    drops[i]++
  }

  // 使用 requestAnimationFrame 实现流畅的动画
  setTimeout(() => {
    requestAnimationFrame(draw)
  }, config.speed)
}

// 初始化绘制
draw()
