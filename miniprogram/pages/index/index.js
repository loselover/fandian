const { ensureLogin } = require('../../services/auth')
const { getCurrentMealPeriod } = require('../../utils/meal-period')

const customMenuStorageKey = (mealValue) => `KAIFAN_CUSTOM_MENU_${mealValue}`
const FULL_SPIN_DEGREES = 1440

const MEAL_OPTIONS = [
  {
    value: 'breakfast',
    label: '早餐',
    icon: '🍳',
    mealPeriod: 'breakfast',
    tasteTags: ['清淡', '热乎'],
    wheelItems: ['豆浆油条', '小笼包', '牛肉面', '粥', '饭团', '三明治', '肠粉', '煎饼']
  },
  {
    value: 'lunch',
    label: '午餐',
    icon: '🥪',
    mealPeriod: 'lunch',
    tasteTags: ['热乎'],
    wheelItems: ['牛腩饭', '黄焖鸡', '麻辣烫', '拌面', '轻食碗', '烧腊饭', '番茄面', '石锅饭']
  },
  {
    value: 'afternoon_tea',
    label: '下午茶',
    icon: '🧋',
    mealPeriod: 'afternoon_tea',
    tasteTags: ['清爽'],
    wheelItems: ['奶茶', '咖啡', '蛋糕', '水果杯', '鸡蛋仔', '酸奶碗', '关东煮', '小面包']
  },
  {
    value: 'dinner',
    label: '晚餐',
    icon: '🍲',
    mealPeriod: 'dinner',
    tasteTags: ['热乎'],
    wheelItems: ['火锅', '烤鱼', '冒菜', '炒菜', '寿司', '砂锅粥', '烤肉饭', '酸菜鱼']
  },
  {
    value: 'late_night',
    label: '夜宵',
    icon: '🍢',
    mealPeriod: 'late_night',
    tasteTags: ['重口', '热乎'],
    wheelItems: ['烧烤', '炸鸡', '小龙虾', '炒粉', '馄饨', '关东煮', '螺蛳粉', '砂锅']
  },
  {
    value: 'random',
    label: '随便吃吃',
    icon: '🍔',
    mealMode: 'random',
    tasteTags: [],
    wheelItems: ['牛腩饭', '轻食碗', '麻辣烫', '拌面', '关东煮', '酸辣粉', '烤鱼', '三明治']
  }
]

const formatDegree = (value) => {
  const fixed = Number(value).toFixed(4)
  return fixed.replace(/\.?0+$/, '')
}

const buildWheelData = (items) => {
  const safeItems = Array.isArray(items) && items.length ? items : ['随便吃点']
  const segmentDeg = 360 / safeItems.length
  const halfSegmentDeg = segmentDeg / 2
  const stops = safeItems.map((item, index) => {
    const color = index % 2 === 0 ? '#fffaf2' : '#f8ddbd'
    const start = formatDegree(index * segmentDeg)
    const end = formatDegree((index + 1) * segmentDeg)
    return `${color} ${start}deg ${end}deg`
  })

  return {
    wheelItems: safeItems,
    wheelLabelClass: safeItems.length > 16
      ? 'wheel-label wheel-label-compact'
      : (safeItems.length > 8 ? 'wheel-label wheel-label-dense' : 'wheel-label'),
    wheelSegments: safeItems.map((name, index) => ({
      id: `${index}-${name}`,
      name,
      style: `transform: rotate(${formatDegree(index * segmentDeg)}deg);`
    })),
    wheelBackground: `conic-gradient(from -${formatDegree(halfSegmentDeg)}deg, ${stops.join(', ')})`
  }
}

const parseMenuInput = (content) => String(content || '')
  .split(/[、,，\s]+/)
  .map((item) => item.trim())
  .filter(Boolean)

Page({
  data: {
    loading: false,
    ...buildWheelData(MEAL_OPTIONS[1].wheelItems),
    wheelRotation: 0,
    selectedMeal: 'lunch',
    currentMealText: '午餐',
    spinHint: '点中间，转出这一顿',
    mealOptions: [],
    resultModalVisible: false,
    resultRecordId: '',
    resultDishName: '',
    resultRestaurantName: '',
    resultReasons: [],
    customMenuVisible: false,
    customMenuDraft: ''
  },

  async onLoad() {
    this.initMealByTime()

    try {
      await ensureLogin()
    } catch (error) {
      wx.showToast({ title: '登录失败，稍后再试', icon: 'none' })
    }
  },

  initMealByTime() {
    const mealPeriod = getCurrentMealPeriod()
    const option = MEAL_OPTIONS.find((item) => item.value === mealPeriod) || MEAL_OPTIONS[1]

    this.setData({
      ...buildWheelData(this.getWheelItems(option)),
      selectedMeal: option.value,
      currentMealText: option.label,
      spinHint: `${option.label}时间，转一转就开饭`,
      mealOptions: this.buildMealOptions(option.value)
    })
  },

  getWheelItems(option) {
    const cached = wx.getStorageSync(customMenuStorageKey(option.value))
    return Array.isArray(cached) && cached.length >= 2 ? cached : option.wheelItems
  },

  buildMealOptions(selectedValue) {
    return MEAL_OPTIONS.map((item) => ({
      ...item,
      className: item.value === selectedValue ? 'meal-chip meal-active' : 'meal-chip'
    }))
  },

  onSelectMeal(event) {
    const value = event.currentTarget.dataset.value
    const option = MEAL_OPTIONS.find((item) => item.value === value) || MEAL_OPTIONS[1]

    this.setData({
      ...buildWheelData(this.getWheelItems(option)),
      selectedMeal: option.value,
      currentMealText: option.label,
      spinHint: `已切换到${option.label}菜单`,
      mealOptions: this.buildMealOptions(option.value)
    })
  },

  onSpin() {
    if (this.data.loading) return

    const target = this.pickWheelTarget()
    const nextRotation = this.getAlignedRotation(target.index)

    this.setData({
      loading: true,
      resultModalVisible: false,
      wheelRotation: nextRotation,
      spinHint: '正在转出一个靠谱选择'
    })

    setTimeout(() => {
      this.showResult(this.buildLocalResult(target))
    }, 980)
  },

  pickWheelTarget() {
    const items = this.data.wheelItems.length ? this.data.wheelItems : ['随便吃点']
    const index = Math.floor(Math.random() * items.length)

    return {
      index,
      name: items[index] || '随便吃点'
    }
  },

  getAlignedRotation(targetIndex) {
    const items = this.data.wheelItems.length ? this.data.wheelItems : ['随便吃点']
    const segmentDeg = 360 / items.length
    const currentRotation = this.data.wheelRotation || 0
    const currentMod = ((currentRotation % 360) + 360) % 360
    const targetMod = (360 - targetIndex * segmentDeg) % 360
    const delta = (targetMod - currentMod + 360) % 360

    return currentRotation + FULL_SPIN_DEGREES + delta
  },

  buildLocalResult(target) {
    const name = target.name || '随便吃点'

    return {
      recordId: '',
      dish: {
        name,
        tags: [this.data.currentMealText]
      },
      restaurant: null,
      reasons: ['本地菜单转出来的灵感', `${this.data.currentMealText}时间可以试试`]
    }
  },

  showResult(result) {
    const dish = result.dish || {}
    const restaurant = result.restaurant || null
    this.setData({
      loading: false,
      resultModalVisible: true,
      resultRecordId: result.recordId || '',
      resultDishName: dish.name || '随便吃点',
      resultRestaurantName: restaurant ? restaurant.name : '',
      resultReasons: Array.isArray(result.reasons) && result.reasons.length
        ? result.reasons
        : ['转盘给出的这一顿灵感'],
      spinHint: dish.name ? `这顿可以吃：${dish.name}` : '转好了'
    })
  },

  onCloseResult() {
    this.setData({
      resultModalVisible: false
    })
  },

  noop() {},

  onAcceptResult() {
    this.setData({
      resultModalVisible: false,
      spinHint: `就吃：${this.data.resultDishName}`
    })
  },

  onCustomMenu() {
    this.setData({
      customMenuVisible: true,
      customMenuDraft: this.data.wheelItems.join('、')
    })
  },

  onCustomMenuInput(event) {
    this.setData({
      customMenuDraft: event.detail.value
    })
  },

  onCloseCustomMenu() {
    this.setData({
      customMenuVisible: false
    })
  },

  onConfirmCustomMenu() {
    const items = parseMenuInput(this.data.customMenuDraft)

    if (items.length < 2) {
      wx.showToast({ title: '至少输入 2 个选项', icon: 'none' })
      return
    }

    wx.setStorageSync(customMenuStorageKey(this.data.selectedMeal), items)
    this.setData({
      ...buildWheelData(items),
      customMenuVisible: false,
      spinHint: '已使用你的自定义菜单'
    })
  },

  onResetMenu() {
    wx.removeStorageSync(customMenuStorageKey(this.data.selectedMeal))
    const option = MEAL_OPTIONS.find((item) => item.value === this.data.selectedMeal) || MEAL_OPTIONS[1]
    this.setData({
      ...buildWheelData(option.wheelItems),
      wheelRotation: 0,
      spinHint: `已清除${option.label}输入缓存`
    })
    wx.showToast({ title: '已重置', icon: 'none' })
  },

  onShareAppMessage() {
    return {
      title: '开饭转盘：不知道吃什么就转一转',
      path: '/pages/index/index'
    }
  }
})
