const STORAGE_KEYS = {
  TOKEN: 'KAIFAN_AUTH_TOKEN',
  USER_PROFILE: 'KAIFAN_USER_PROFILE',
  LAST_RECOMMEND_CONTEXT: 'KAIFAN_LAST_RECOMMEND_CONTEXT'
}

const MEAL_PERIODS = {
  breakfast: '早餐',
  lunch: '午餐',
  afternoon_tea: '下午茶',
  dinner: '晚餐',
  late_night: '夜宵'
}

const MEAL_MODES = [
  { value: 'dine_in', label: '堂食' },
  { value: 'takeaway_idea', label: '外卖灵感' },
  { value: 'cook', label: '自己做' },
  { value: 'random', label: '随便' }
]

const BUDGET_OPTIONS = [
  { value: 'any', label: '不限', min: 0, max: 200000 },
  { value: 'under_20', label: '20元内', min: 0, max: 2000 },
  { value: '20_40', label: '20-40元', min: 2000, max: 4000 },
  { value: '40_80', label: '40-80元', min: 4000, max: 8000 },
  { value: 'over_80', label: '80元以上', min: 8000, max: 200000 }
]

const TASTE_TAGS = ['清淡', '香辣', '重口', '健康', '热乎', '冰爽']

const DISLIKE_TAGS = ['香菜', '葱蒜', '海鲜', '牛羊肉', '花生', '乳制品']

const DISTANCE_OPTIONS = [
  { value: 500, label: '500m' },
  { value: 1000, label: '1km' },
  { value: 3000, label: '3km' },
  { value: 50000, label: '不限' }
]

const SCENE_OPTIONS = [
  { value: 'quick', label: '快速' },
  { value: 'wheel', label: '转盘' },
  { value: 'blind_box', label: '盲盒' }
]

const ACTION_TEXT = {
  recommended: '推荐',
  rerolled: '换一个',
  favorited: '收藏',
  rejected: '不想吃',
  accepted: '已吃'
}

module.exports = {
  STORAGE_KEYS,
  MEAL_PERIODS,
  MEAL_MODES,
  BUDGET_OPTIONS,
  TASTE_TAGS,
  DISLIKE_TAGS,
  DISTANCE_OPTIONS,
  SCENE_OPTIONS,
  ACTION_TEXT
}
