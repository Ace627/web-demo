/* 图片拼接：原生 Canvas 实现，图片全程留在本地，不上传服务器 */

/** 是否 WebKit 内核（Safari 与 iOS 上的全部浏览器）：画布存在远小于单边上限的总像素面积限制 */
const isWebKit = /Apple/.test(navigator.vendor)

/** 浏览器画布单边像素上限，超出后画布会静默失败，须提前拦截 */
const CANVAS_MAX_SIDE = 16384

/** 画布总像素上限：WebKit 系固定 4096×4096，Chromium 系按单边上限平方兜底 */
const CANVAS_MAX_AREA = isWebKit ? 4096 * 4096 : CANVAS_MAX_SIDE * CANVAS_MAX_SIDE

/** 每行/每列张数上限：0 表示不限，其余为 1~10 张 */
const GROUPING_MAX = 10

/** 素材条上的图标（行内 SVG，颜色随按钮文字） */
const ICONS = {
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>',
}

/** 空态拖拽区 */
const dropZone = document.getElementById('dropZone')

/** 工作区容器 */
const workbench = document.getElementById('workbench')

/** 素材条与其中的缩略图滚动列表 */
const stripList = document.getElementById('stripList')
const addTile = document.getElementById('addTile')

/** 素材数量文案 */
const statusCount = document.getElementById('statusCount')

/** 预计输出尺寸文案 */
const statusSize = document.getElementById('statusSize')

/** 参数区容器（事件委托） */
const paramsEl = document.querySelector('.params')

/** 间距滑杆与数值 */
const gapRange = document.getElementById('gapRange')
const gapValue = document.getElementById('gapValue')

/** 每行/每列张数：标签、步进器与数值 */
const groupingLabel = document.getElementById('groupingLabel')
const groupMinus = document.getElementById('groupMinus')
const groupPlus = document.getElementById('groupPlus')
const groupValue = document.getElementById('groupValue')
const groupNote = document.getElementById('groupNote')

/** 背景色选择器、透明开关与色值文案 */
const bgColorInput = document.getElementById('bgColorInput')
const transparentBtn = document.getElementById('transparentBtn')
const bgColorText = document.getElementById('bgColorText')

/** 起始对齐文案按钮（横向拼为顶部，竖向拼为靠左） */
const alignStartBtn = document.getElementById('alignStartBtn')

/** 结果预览画布 */
const previewCanvas = document.getElementById('previewCanvas')

/** 导出区 */
const exportSize = document.getElementById('exportSize')
const exportLabel = document.getElementById('exportLabel')
const exportBtn = document.getElementById('exportBtn')
const clearBtn = document.getElementById('clearBtn')

/** 文件选择器（空态与追加瓦片共用） */
const fileInput = document.getElementById('fileInput')

/** 轻提示容器 */
const toastHost = document.getElementById('toastHost')

/** 待拼接图片列表（按拼接顺序） */
const state = {
  items: [],
  /** 拼接方向：horizontal 横向 / vertical 竖向 */
  direction: 'horizontal',
  /** 图片间距（像素） */
  gap: 16,
  /** 每组张数：横向为每行张数，竖向为每列张数；0 表示不限（单行/单列） */
  perLine: 0,
  /** 对齐方式：center 居中 / start 顶部（横向）或靠左（竖向） */
  alignment: 'center',
  /** 输出格式：png / jpeg */
  format: 'png',
  /** 间隔背景色：null 为透明 */
  bgColor: '#000000',
  /** 结果尺寸（像素），无图时为 0 */
  resultWidth: 0,
  resultHeight: 0,
  /** 是否正在导出 */
  exporting: false,
}

/** 条目 id 自增种子 */
let idSeed = 0

/**
 * 轻提示：相同文案复用同一条，避免连续操作刷屏
 *
 * @param {string} message 提示文案
 * @param {'info'|'warning'|'error'|'success'} type 提示类型
 */
function toast(message, type = 'info') {
  let el = [...toastHost.children].find((node) => node.dataset.message === message)
  if (!el) {
    el = document.createElement('div')
    el.dataset.message = message
    toastHost.append(el)
  }
  el.className = `toast toast-${type}`
  el.textContent = message
  // 强制回流，重复提示时重播入场动画
  void el.offsetWidth
  el.classList.add('is-visible')
  clearTimeout(el.hideTimer)
  el.hideTimer = setTimeout(() => {
    el.classList.remove('is-visible')
    setTimeout(() => el.remove(), 300)
  }, 2400)
}

/**
 * 加载图片文件为可绘制的 Image 元素
 *
 * @param {File} file 图片文件对象
 * @returns {Promise<HTMLImageElement>} 加载完成的 Image（src 为 objectURL，释放由条目移除逻辑负责）
 */
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image load failed'))
    }
    image.src = url
  })
}

/**
 * 批量加载图片文件并追加到列表尾部，完成后统一刷新界面
 *
 * @param {FileList|File[]} files 图片文件集合（来自选择、粘贴或拖放）
 */
async function addFiles(files) {
  const list = [...files].filter((file) => file.type.startsWith('image/'))
  if (!list.length) return
  for (const file of list) {
    try {
      const image = await loadImage(file)
      state.items.push({
        id: ++idSeed,
        name: file.name,
        url: image.src,
        image,
        width: image.naturalWidth,
        height: image.naturalHeight,
      })
    } catch {
      toast(`图片「${file.name}」加载失败`, 'error')
    }
  }
  syncWorkbench()
}

/**
 * 创建素材条上的圆形操作按钮
 *
 * @param {'up'|'down'|'close'} icon 图标名
 * @param {string} label 无障碍标签
 * @param {boolean} disabled 是否禁用
 * @param {Function} onClick 点击回调
 * @returns {HTMLButtonElement} 操作按钮
 */
function createAction(icon, label, disabled, onClick) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'strip-action'
  button.title = label
  button.setAttribute('aria-label', label)
  button.disabled = disabled
  button.innerHTML = ICONS[icon]
  button.addEventListener('click', onClick)
  return button
}

/** 渲染素材条列表：缩略图 + 顺序角标 + 悬浮操作 + 尺寸脚注；追加瓦片固定在外层，不参与滚动 */
function renderStrip() {
  stripList.replaceChildren()

  state.items.forEach((item, index) => {
    const wrap = document.createElement('div')
    wrap.className = 'strip-item'

    const image = document.createElement('img')
    image.className = 'strip-image'
    image.src = item.url
    image.alt = item.name
    image.draggable = false

    const badge = document.createElement('span')
    badge.className = 'strip-index'
    badge.textContent = String(index + 1)

    const actions = document.createElement('div')
    actions.className = 'strip-actions'
    actions.append(
      createAction('up', '前移', index === 0, () => moveItem(index, -1)),
      createAction('down', '后移', index === state.items.length - 1, () => moveItem(index, 1)),
      createAction('close', '移除', false, () => removeItem(index)),
    )

    const size = document.createElement('span')
    size.className = 'strip-size'
    size.textContent = `${item.width} × ${item.height}`

    wrap.append(image, badge, actions, size)
    stripList.append(wrap)
  })
}

/**
 * 调整图片顺序：与相邻条目交换位置
 *
 * @param {number} index 目标条目下标
 * @param {number} offset 移动偏移（-1 前移 / 1 后移）
 */
function moveItem(index, offset) {
  const target = index + offset
  if (target < 0 || target >= state.items.length) return
  const list = [...state.items]
  ;[list[index], list[target]] = [list[target], list[index]]
  state.items = list
  renderStrip()
  renderResult()
  updateStatus()
}

/**
 * 移除指定条目并释放其预览地址
 *
 * @param {number} index 目标条目下标
 */
function removeItem(index) {
  const [removed] = state.items.splice(index, 1)
  if (removed) URL.revokeObjectURL(removed.url)
  syncWorkbench()
}

/** 清空全部图片并释放预览地址 */
function handleClear() {
  state.items.forEach((item) => URL.revokeObjectURL(item.url))
  state.items = []
  syncWorkbench()
}

/** 更新空态/工作区切换、素材条、预览与状态文案 */
function syncWorkbench() {
  const hasItems = state.items.length > 0
  dropZone.hidden = hasItems
  workbench.hidden = !hasItems
  renderStrip()
  renderResult()
  updateStatus()
}

/** 刷新素材数量、分组信息与预计输出尺寸文案 */
function updateStatus() {
  statusCount.textContent = `已添加 ${state.items.length} 张图片`
  if (!canExport()) {
    statusSize.textContent = ''
    return
  }
  const grouping = groupingText()
  statusSize.textContent = `${grouping ? `${grouping} · ` : ''}预计输出 ${state.resultWidth} × ${state.resultHeight}px`
}

/** 是否满足导出条件：至少一张图且已有有效结果 */
function canExport() {
  return state.items.length >= 1 && state.resultWidth > 0
}

/** 同步导出按钮的可用状态与文案 */
function syncExportState() {
  exportBtn.disabled = !canExport() || state.exporting
  exportLabel.textContent = state.exporting ? '导出中…' : '下载拼接结果'
  exportSize.textContent = canExport() ? `${state.resultWidth} × ${state.resultHeight}px` : '—'
}

/**
 * 按每组张数切分图片序列
 *
 * @param {Array} items 图片列表（按拼接顺序）
 * @param {number} size 每组张数，0 或负数表示不限（只成一组）
 * @returns {Array<Array>} 分组结果
 */
function chunkItems(items, size) {
  if (!size || size <= 0) return [items]
  const groups = []
  for (let index = 0; index < items.length; index += size) groups.push(items.slice(index, index + size))
  return groups
}

/**
 * 按当前参数把全部图片绘制到预览画布，并记录结果尺寸
 *
 * 以“组”为单位布局：横向每组是一行（每行张数），竖向每组是一列（每列张数）；
 * 组内沿主轴依次累积、组间沿交叉轴堆叠，对齐方式只作用于组内的交叉轴偏移；
 * 各组主轴尺寸不一时整体靠起点对齐，其余区域由背景色填充；单张图也绘制（作为带背景色的导出预览）
 */
function renderResult() {
  previewCanvas.classList.toggle('is-transparent', !state.bgColor)
  previewCanvas.classList.toggle('is-vertical', state.direction === 'vertical')

  if (!state.items.length) {
    previewCanvas.classList.remove('is-grid')
    state.resultWidth = 0
    state.resultHeight = 0
    syncExportState()
    return
  }

  const isHorizontal = state.direction === 'horizontal'
  const mainOf = (item) => (isHorizontal ? item.width : item.height)
  const crossOf = (item) => (isHorizontal ? item.height : item.width)
  const groups = chunkItems(state.items, state.perLine)

  /* 组主轴尺寸含组内间距；组交叉尺寸取组内最大值 */
  const groupMains = groups.map((group) => group.reduce((total, item) => total + mainOf(item), 0) + state.gap * (group.length - 1))
  const groupCrosses = groups.map((group) => Math.max(...group.map(crossOf)))

  const rawMainTotal = Math.max(...groupMains)
  const rawCrossTotal = groupCrosses.reduce((total, size) => total + size, 0) + state.gap * (groups.length - 1)
  const rawWidth = isHorizontal ? rawMainTotal : rawCrossTotal
  const rawHeight = isHorizontal ? rawCrossTotal : rawMainTotal
  const emptySide = Math.max(rawWidth, rawHeight) === 0

  /* 原图像素普遍远超屏幕，超出画布单边/总面积上限时整体等比缩小兜底，而非直接拒绝拼接 */
  const scale = emptySide ? 1 : Math.min(1, CANVAS_MAX_SIDE / Math.max(rawWidth, rawHeight), Math.sqrt(CANVAS_MAX_AREA / (rawWidth * rawHeight)))
  if (scale < 1) {
    toast(`图片较大，已自动缩小到 ${Math.round(scale * 100)}% 以适配画布上限`, 'warning')
  }

  const scaledGap = state.gap * scale
  /* 组交叉尺寸逐个取整再累加，交叉轴间距同样取整，保证多行/多列时不出现累积空缝 */
  const crossSizes = groupCrosses.map((size) => Math.round(size * scale))
  const crossGap = Math.round(scaledGap)
  const mainTotal = Math.round(rawMainTotal * scale)
  const crossTotal = crossSizes.reduce((total, size) => total + size, 0) + crossGap * (groups.length - 1)
  const width = Math.max(1, isHorizontal ? mainTotal : crossTotal)
  const height = Math.max(1, isHorizontal ? crossTotal : mainTotal)

  previewCanvas.width = width
  previewCanvas.height = height
  /* 多行/多列时结果趋于方正，交给样式整体适配面板，避免缩在中间一小块 */
  previewCanvas.classList.toggle('is-grid', groups.length > 1)
  const context = previewCanvas.getContext('2d')
  if (!context) return

  // JPG 不支持透明通道，未选色时兜底白色避免透明区域发黑；PNG 选了背景色时同样铺底
  const fillColor = state.format === 'jpeg' ? state.bgColor || '#ffffff' : state.bgColor
  if (fillColor) {
    context.fillStyle = fillColor
    context.fillRect(0, 0, width, height)
  }

  let crossOffset = 0
  groups.forEach((group, groupIndex) => {
    let mainOffset = 0
    for (const item of group) {
      const drawMainSize = mainOf(item) * scale
      const drawCrossSize = crossOf(item) * scale
      const alignOffset = state.alignment === 'center' ? (crossSizes[groupIndex] - drawCrossSize) / 2 : 0
      const x = isHorizontal ? mainOffset : crossOffset + alignOffset
      const y = isHorizontal ? crossOffset + alignOffset : mainOffset
      /* drawImage 参数是宽/高而非主轴/交叉轴，竖向拼时二者不可直接沿用 */
      const drawWidth = isHorizontal ? drawMainSize : drawCrossSize
      const drawHeight = isHorizontal ? drawCrossSize : drawMainSize
      context.drawImage(item.image, x, y, drawWidth, drawHeight)
      mainOffset += drawMainSize + scaledGap
    }
    crossOffset += crossSizes[groupIndex] + crossGap
  })

  state.resultWidth = width
  state.resultHeight = height
  syncExportState()
  if (!workbench.hidden) updateStatus()
}

/** 导出拼接结果：画布转为对应格式文件并触发浏览器下载 */
async function handleExport() {
  if (!canExport() || state.exporting) return
  state.exporting = true
  syncExportState()
  try {
    const blob = await new Promise((resolve) => previewCanvas.toBlob(resolve, `image/${state.format}`, 0.92))
    if (!blob) {
      toast('拼接结果导出失败，请重试', 'error')
      return
    }
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `拼接图片.${state.format === 'png' ? 'png' : 'jpg'}`
    // 临时挂到文档内再点击，兼容部分浏览器对游离节点的下载限制
    document.body.append(link)
    link.click()
    link.remove()
    // 延迟释放：立刻回收会让部分浏览器取消刚发起的下载
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  } finally {
    state.exporting = false
    syncExportState()
  }
}

/**
 * 切换参数选项
 *
 * @param {'direction'|'alignment'|'format'} group 参数分组
 * @param {string} value 选项值
 */
function setOption(group, value) {
  if (state[group] === value) return
  state[group] = value

  const groupEl = paramsEl.querySelector(`.segmented[data-group="${group}"]`)
  if (groupEl) {
    groupEl.querySelectorAll('.segmented-btn').forEach((button) => {
      const active = button.dataset.value === value
      button.classList.toggle('is-active', active)
      button.setAttribute('aria-checked', String(active))
    })
  }

  if (group === 'direction') {
    const isHorizontal = value === 'horizontal'
    alignStartBtn.textContent = isHorizontal ? '顶部' : '靠左'
    groupingLabel.textContent = isHorizontal ? '每行张数' : '每列张数'
    groupNote.textContent = isHorizontal ? '超出自动换行' : '超出自动换列'
    syncGroupState()
  }
  renderResult()
  updateStatus()
}

/** 同步背景色相关控件：透明开关状态与色值文案 */
function syncColorState() {
  transparentBtn.setAttribute('aria-pressed', String(!state.bgColor))
  bgColorText.textContent = state.bgColor || '透明'
}

/** 同步分组张数控件：0 显示“不限”，其余显示“N 张”；到达边界时禁用对应按钮 */
function syncGroupState() {
  groupValue.textContent = state.perLine ? `${state.perLine} 张` : '不限'
  groupMinus.disabled = state.perLine <= 0
  groupPlus.disabled = state.perLine >= GROUPING_MAX
  groupMinus.setAttribute('aria-label', `减少${groupingLabel.textContent}`)
  groupPlus.setAttribute('aria-label', `增加${groupingLabel.textContent}`)
}

/**
 * 调整每行/每列张数并重绘
 *
 * @param {number} delta 步进方向（-1 减少 / 1 增加）
 */
function setGrouping(delta) {
  const next = Math.min(GROUPING_MAX, Math.max(0, state.perLine + delta))
  if (next === state.perLine) return
  state.perLine = next
  syncGroupState()
  renderResult()
  updateStatus()
}

/** 当前分组提示：每行 N 张 · 共 M 行；不限或只有一组时返回空串 */
function groupingText() {
  if (!state.perLine || state.items.length <= state.perLine) return ''
  const isHorizontal = state.direction === 'horizontal'
  const unit = isHorizontal ? '行' : '列'
  return `每${unit} ${state.perLine} 张 · 共 ${Math.ceil(state.items.length / state.perLine)} ${unit}`
}

/* ---------- 事件绑定 ---------- */

dropZone.addEventListener('click', () => fileInput.click())

addTile.addEventListener('click', () => fileInput.click())

dropZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    fileInput.click()
  }
})

fileInput.addEventListener('change', async () => {
  const files = [...fileInput.files]
  fileInput.value = ''
  await addFiles(files)
})

paramsEl.addEventListener('click', (event) => {
  const button = event.target.closest('.segmented-btn')
  if (!button) return
  const group = button.closest('.segmented').dataset.group
  setOption(group, button.dataset.value)
})

gapRange.addEventListener('input', () => {
  state.gap = Number(gapRange.value)
  gapValue.textContent = `${state.gap}px`
  renderResult()
  updateStatus()
})

groupMinus.addEventListener('click', () => setGrouping(-1))
groupPlus.addEventListener('click', () => setGrouping(1))

bgColorInput.addEventListener('input', () => {
  state.bgColor = bgColorInput.value
  syncColorState()
  renderResult()
})

transparentBtn.addEventListener('click', () => {
  state.bgColor = state.bgColor ? null : bgColorInput.value || '#ffffff'
  syncColorState()
  renderResult()
})

clearBtn.addEventListener('click', handleClear)
exportBtn.addEventListener('click', handleExport)

/* 粘贴：剪贴板不含图片时不拦截，交由浏览器默认行为处理 */
document.addEventListener('paste', (event) => {
  const files = [...(event.clipboardData?.files ?? [])].filter((file) => file.type.startsWith('image/'))
  if (!files.length) return
  event.preventDefault()
  addFiles(files)
})

/* 拖放：整页均可作为图片落放区 */
window.addEventListener('dragover', (event) => {
  if (!event.dataTransfer?.types.includes('Files')) return
  event.preventDefault()
  if (!state.items.length) dropZone.classList.add('is-dragging')
})

window.addEventListener('dragleave', (event) => {
  if (event.relatedTarget) return
  dropZone.classList.remove('is-dragging')
})

window.addEventListener('drop', (event) => {
  dropZone.classList.remove('is-dragging')
  const files = [...(event.dataTransfer?.files ?? [])].filter((file) => file.type.startsWith('image/'))
  if (!files.length) return
  event.preventDefault()
  addFiles(files)
})

/* 初始化 */
gapRange.value = String(state.gap)
gapValue.textContent = `${state.gap}px`
syncGroupState()
bgColorInput.value = state.bgColor
syncColorState()
syncWorkbench()
syncExportState()
