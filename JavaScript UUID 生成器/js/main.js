// 生成 UUID v4 字符串：原生接口负责随机性，再按需去横线、转大写
function createUUID(includeDash = true, uppercase = false) {
  let uuid = crypto.randomUUID()

  if (!includeDash) {
    uuid = uuid.replace(/-/g, '')
  }

  if (uppercase) {
    uuid = uuid.toUpperCase()
  }

  return uuid
}

const countInput = document.getElementById('count')
const dashInput = document.getElementById('dash')
const uppercaseInput = document.getElementById('uppercase')
const generateBtn = document.getElementById('generateBtn')
const uuidList = document.getElementById('uuidList')

// 单条 UUID 的 DOM：序号 + 内容 + 复制按钮
function createItem(index, uuid) {
  const item = document.createElement('div')
  item.classList.add('uuid-item')

  const number = document.createElement('span')
  number.classList.add('uuid-number')
  number.textContent = `${index + 1}、`

  const text = document.createElement('span')
  text.classList.add('uuid-text')
  text.textContent = uuid

  const copyButton = document.createElement('button')
  copyButton.type = 'button'
  copyButton.classList.add('copy-btn')
  copyButton.textContent = '复制'
  copyButton.addEventListener('click', () => {
    navigator.clipboard.writeText(uuid).then(() => {
      alert('UUID 已复制到剪贴板')
    })
  })

  item.append(number, text, copyButton)

  return item
}

// 按当前参数生成一批 UUID 并渲染
function generateUUID() {
  const count = parseInt(countInput.value, 10)
  const includeDash = dashInput.checked
  const uppercase = uppercaseInput.checked

  const fragment = document.createDocumentFragment()

  for (let i = 0; i < count; i += 1) {
    fragment.appendChild(createItem(i, createUUID(includeDash, uppercase)))
  }

  uuidList.replaceChildren(fragment)
  uuidList.scrollTop = 0
}

generateBtn.addEventListener('click', generateUUID)
