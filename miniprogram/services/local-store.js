const { STORAGE_KEYS } = require('../config/constants')

const LOCAL_KEYS = {
  USER: 'KAIFAN_LOCAL_USER',
  DISHES: 'KAIFAN_LOCAL_DISHES',
  RESTAURANTS: 'KAIFAN_LOCAL_RESTAURANTS',
  FAVORITES: 'KAIFAN_LOCAL_FAVORITES',
  HISTORY: 'KAIFAN_LOCAL_HISTORY',
  BLACKLIST: 'KAIFAN_LOCAL_BLACKLIST',
  LOCATIONS: 'KAIFAN_LOCAL_LOCATIONS'
}

const LOCAL_USER = {
  id: 'local_user',
  hasProfile: true,
  mode: 'local'
}

const DEFAULT_PROFILE = {
  tasteTags: [],
  dislikeTags: [],
  budgetMinCent: 2000,
  budgetMaxCent: 4000,
  distanceLimitMeters: 1000,
  mealModes: ['dine_in']
}

const DEFAULT_DISHES = [
  {
    id: 'dish_001',
    name: '番茄牛腩饭',
    category: '米饭',
    tags: ['米饭', '热乎', '午餐'],
    tasteTags: ['热乎'],
    budgetMinCent: 2800,
    budgetMaxCent: 4200,
    mealPeriods: ['lunch', 'dinner'],
    peopleMin: 1,
    peopleMax: 2,
    imageUrl: ''
  },
  {
    id: 'dish_002',
    name: '青椒肉丝拌面',
    category: '面',
    tags: ['面', '香辣', '出餐快'],
    tasteTags: ['香辣', '热乎'],
    budgetMinCent: 2200,
    budgetMaxCent: 3600,
    mealPeriods: ['lunch', 'dinner', 'late_night'],
    peopleMin: 1,
    peopleMax: 1,
    imageUrl: ''
  },
  {
    id: 'dish_003',
    name: '鸡胸牛油果轻食碗',
    category: '轻食',
    tags: ['健康', '清淡', '轻食'],
    tasteTags: ['健康', '清淡'],
    budgetMinCent: 3600,
    budgetMaxCent: 5800,
    mealPeriods: ['lunch', 'dinner'],
    peopleMin: 1,
    peopleMax: 1,
    imageUrl: ''
  },
  {
    id: 'dish_004',
    name: '麻辣烫',
    category: '小吃',
    tags: ['香辣', '热乎', '随便'],
    tasteTags: ['香辣', '重口', '热乎'],
    budgetMinCent: 2500,
    budgetMaxCent: 4500,
    mealPeriods: ['lunch', 'dinner', 'late_night'],
    peopleMin: 1,
    peopleMax: 3,
    imageUrl: ''
  },
  {
    id: 'dish_005',
    name: '便利店关东煮',
    category: '便利店',
    tags: ['热乎', '快手', '夜宵'],
    tasteTags: ['热乎'],
    budgetMinCent: 1200,
    budgetMaxCent: 2600,
    mealPeriods: ['afternoon_tea', 'late_night'],
    peopleMin: 1,
    peopleMax: 1,
    imageUrl: ''
  },
  {
    id: 'dish_006',
    name: '虾仁滑蛋饭',
    category: '米饭',
    tags: ['米饭', '清淡', '午餐'],
    tasteTags: ['清淡', '热乎'],
    budgetMinCent: 3200,
    budgetMaxCent: 5200,
    mealPeriods: ['lunch', 'dinner'],
    peopleMin: 1,
    peopleMax: 2,
    imageUrl: ''
  },
  {
    id: 'dish_007',
    name: '酸辣粉',
    category: '粉',
    tags: ['香辣', '重口', '热乎'],
    tasteTags: ['香辣', '重口'],
    budgetMinCent: 1800,
    budgetMaxCent: 3200,
    mealPeriods: ['lunch', 'dinner', 'late_night'],
    peopleMin: 1,
    peopleMax: 1,
    imageUrl: ''
  },
  {
    id: 'dish_008',
    name: '三明治和冰美式',
    category: '轻食',
    tags: ['冰爽', '早餐', '快手'],
    tasteTags: ['冰爽', '健康'],
    budgetMinCent: 2600,
    budgetMaxCent: 4600,
    mealPeriods: ['breakfast', 'afternoon_tea'],
    peopleMin: 1,
    peopleMax: 1,
    imageUrl: ''
  },
  {
    id: 'dish_009',
    name: '小份黄焖鸡',
    category: '米饭',
    tags: ['米饭', '热乎', '下饭'],
    tasteTags: ['热乎', '重口'],
    budgetMinCent: 2400,
    budgetMaxCent: 3800,
    mealPeriods: ['lunch', 'dinner'],
    peopleMin: 1,
    peopleMax: 2,
    imageUrl: ''
  },
  {
    id: 'dish_010',
    name: '家常西红柿鸡蛋面',
    category: '自己做',
    tags: ['自己做', '清淡', '热乎'],
    tasteTags: ['清淡', '热乎'],
    budgetMinCent: 800,
    budgetMaxCent: 1800,
    mealPeriods: ['breakfast', 'lunch', 'dinner', 'late_night'],
    peopleMin: 1,
    peopleMax: 3,
    imageUrl: ''
  },
  {
    id: 'dish_011',
    name: '双拼烧腊饭',
    category: '米饭',
    tags: ['米饭', '重口', '午餐'],
    tasteTags: ['重口', '热乎'],
    budgetMinCent: 3500,
    budgetMaxCent: 5800,
    mealPeriods: ['lunch', 'dinner'],
    peopleMin: 1,
    peopleMax: 2,
    imageUrl: ''
  },
  {
    id: 'dish_012',
    name: '水果酸奶杯',
    category: '轻食',
    tags: ['健康', '冰爽', '下午茶'],
    tasteTags: ['健康', '冰爽'],
    budgetMinCent: 1800,
    budgetMaxCent: 3600,
    mealPeriods: ['breakfast', 'afternoon_tea'],
    peopleMin: 1,
    peopleMax: 1,
    imageUrl: ''
  }
]

const DEFAULT_RESTAURANTS = [
  {
    id: 'rest_001',
    name: '楼下快餐',
    address: '公司楼下 1 层',
    latitude: 31.2304,
    longitude: 121.4737,
    category: '快餐',
    tags: ['出餐快', '一人食', '热乎'],
    avgPriceCent: 3200,
    imageUrl: '',
    sourceType: 'system',
    visibility: 'public',
    status: 'active'
  },
  {
    id: 'rest_002',
    name: '巷口面馆',
    address: '园区东门旁',
    latitude: 31.2312,
    longitude: 121.4751,
    category: '面馆',
    tags: ['面', '香辣', '午餐'],
    avgPriceCent: 2600,
    imageUrl: '',
    sourceType: 'system',
    visibility: 'public',
    status: 'active'
  },
  {
    id: 'rest_003',
    name: '清爽轻食社',
    address: '写字楼 B 座 2 层',
    latitude: 31.2298,
    longitude: 121.4728,
    category: '轻食',
    tags: ['健康', '清淡', '沙拉'],
    avgPriceCent: 4600,
    imageUrl: '',
    sourceType: 'system',
    visibility: 'public',
    status: 'active'
  }
]

function read(key, fallback) {
  const value = wx.getStorageSync(key)
  if (value === '' || value === null || typeof value === 'undefined') return fallback
  return value
}

function write(key, value) {
  wx.setStorageSync(key, value)
  return value
}

function makeId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

function toNumber(value, fallback = 0) {
  const number = Number(value)
  return Number.isFinite(number) ? number : fallback
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function daysAgo(days) {
  return Date.now() - days * 24 * 60 * 60 * 1000
}

function distanceMeters(from, to) {
  if (!from || !to) return null
  const lat1 = toNumber(from.latitude, null)
  const lon1 = toNumber(from.longitude, null)
  const lat2 = toNumber(to.latitude, null)
  const lon2 = toNumber(to.longitude, null)
  if ([lat1, lon1, lat2, lon2].some((item) => item === null)) return null

  const radius = 6371000
  const toRad = (degree) => degree * Math.PI / 180
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  return Math.round(radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))
}

function getLocalUser() {
  return write(LOCAL_KEYS.USER, read(LOCAL_KEYS.USER, LOCAL_USER))
}

function getProfile() {
  return read(STORAGE_KEYS.USER_PROFILE, read('KAIFAN_LOCAL_PROFILE', DEFAULT_PROFILE))
}

function updateProfile(profile) {
  const next = {
    ...DEFAULT_PROFILE,
    ...profile,
    tasteTags: Array.isArray(profile.tasteTags) ? profile.tasteTags : [],
    dislikeTags: Array.isArray(profile.dislikeTags) ? profile.dislikeTags : [],
    mealModes: Array.isArray(profile.mealModes) && profile.mealModes.length ? profile.mealModes : ['dine_in']
  }
  write('KAIFAN_LOCAL_PROFILE', next)
  return write(STORAGE_KEYS.USER_PROFILE, next)
}

function getDishes() {
  return read(LOCAL_KEYS.DISHES, DEFAULT_DISHES)
}

function getRestaurants() {
  return read(LOCAL_KEYS.RESTAURANTS, DEFAULT_RESTAURANTS)
}

function saveRestaurants(restaurants) {
  return write(LOCAL_KEYS.RESTAURANTS, restaurants)
}

function listRestaurants() {
  return {
    items: getRestaurants().filter((item) => item.status !== 'inactive')
  }
}

function getRestaurant(id) {
  const restaurant = getRestaurants().find((item) => item.id === id)
  if (!restaurant) throw new Error('餐厅不存在')
  return restaurant
}

function createRestaurant(data) {
  const restaurant = {
    id: makeId('rest'),
    name: data.name,
    address: data.address,
    latitude: toNumber(data.latitude),
    longitude: toNumber(data.longitude),
    category: data.category,
    tags: Array.isArray(data.tags) ? data.tags : [],
    avgPriceCent: toNumber(data.avgPriceCent),
    imageUrl: data.imageUrl || '',
    sourceType: 'user',
    visibility: 'private',
    status: 'active',
    createdAt: new Date().toISOString()
  }
  saveRestaurants([restaurant].concat(getRestaurants()))
  return restaurant
}

function updateRestaurant(id, data) {
  const restaurants = getRestaurants()
  const index = restaurants.findIndex((item) => item.id === id)
  if (index < 0) throw new Error('餐厅不存在')
  restaurants[index] = {
    ...restaurants[index],
    ...data,
    latitude: toNumber(data.latitude, restaurants[index].latitude),
    longitude: toNumber(data.longitude, restaurants[index].longitude),
    avgPriceCent: toNumber(data.avgPriceCent, restaurants[index].avgPriceCent),
    tags: Array.isArray(data.tags) ? data.tags : restaurants[index].tags,
    updatedAt: new Date().toISOString()
  }
  saveRestaurants(restaurants)
  return restaurants[index]
}

function deleteRestaurant(id) {
  return saveRestaurants(getRestaurants().filter((item) => item.id !== id))
}

function getFavorites() {
  return read(LOCAL_KEYS.FAVORITES, [])
}

function saveFavorites(favorites) {
  return write(LOCAL_KEYS.FAVORITES, favorites)
}

function listFavorites() {
  return { items: getFavorites() }
}

function createFavorite(data) {
  const favorite = {
    id: makeId('fav'),
    ...data,
    createdAt: new Date().toISOString()
  }
  saveFavorites([favorite].concat(getFavorites()))
  return favorite
}

function deleteFavorite(id) {
  return saveFavorites(getFavorites().filter((item) => item.id !== id))
}

function getHistory() {
  return read(LOCAL_KEYS.HISTORY, [])
}

function saveHistory(records) {
  return write(LOCAL_KEYS.HISTORY, records.slice(0, 100))
}

function getBlacklist() {
  const now = Date.now()
  const items = read(LOCAL_KEYS.BLACKLIST, []).filter((item) => {
    if (!item.expiresAt) return true
    return new Date(item.expiresAt).getTime() > now
  })
  write(LOCAL_KEYS.BLACKLIST, items)
  return items
}

function listBlacklist() {
  return { items: getBlacklist() }
}

function createBlacklistItem(data) {
  const item = {
    id: makeId('black'),
    targetType: data.targetType || 'tag',
    targetValue: data.targetValue || '',
    reason: data.reason || '',
    createdAt: new Date().toISOString()
  }
  write(LOCAL_KEYS.BLACKLIST, [item].concat(getBlacklist()))
  return item
}

function deleteBlacklistItem(id) {
  return write(LOCAL_KEYS.BLACKLIST, getBlacklist().filter((item) => item.id !== id))
}

function hasBlockedTag(dish, profile, blacklist) {
  const blockedDishIds = blacklist
    .filter((item) => item.targetType === 'dish')
    .map((item) => item.targetValue)
  if (blockedDishIds.indexOf(dish.id) >= 0) return true

  const dislikeTags = profile.dislikeTags || []
  const blockedTags = blacklist
    .filter((item) => item.targetType === 'tag')
    .map((item) => item.targetValue)
  const tags = [].concat(dish.tags || [], dish.tasteTags || [])
  return tags.some((tag) => dislikeTags.indexOf(tag) >= 0 || blockedTags.indexOf(tag) >= 0)
}

function budgetOverlaps(dish, payload) {
  const min = toNumber(payload.budgetMinCent, 0)
  const max = toNumber(payload.budgetMaxCent, 200000)
  return dish.budgetMaxCent >= min && dish.budgetMinCent <= max
}

function peopleMatches(dish, payload) {
  const peopleCount = toNumber(payload.peopleCount, 1)
  return peopleCount >= dish.peopleMin && peopleCount <= dish.peopleMax
}

function mealMatches(dish, payload) {
  return !payload.mealPeriod || (dish.mealPeriods || []).indexOf(payload.mealPeriod) >= 0
}

function getRecentPenalty(dish, restaurant) {
  const recent = getHistory().filter((item) => {
    const time = new Date(item.updatedAt || item.createdAt || 0).getTime()
    return time > daysAgo(3) && ['accepted', 'rejected'].indexOf(item.action) >= 0
  })

  return recent.some((item) => {
    const sameDish = item.dish && item.dish.id === dish.id
    const sameRestaurant = restaurant && item.restaurant && item.restaurant.id === restaurant.id
    return sameDish || sameRestaurant
  })
}

function scoreCandidate(dish, restaurant, payload, profile) {
  const selectedTags = payload.tasteTags || profile.tasteTags || []
  const dishTags = [].concat(dish.tags || [], dish.tasteTags || [])
  const matchedTasteCount = dishTags.filter((tag) => selectedTags.indexOf(tag) >= 0).length
  const tasteScore = selectedTags.length ? Math.min(30, matchedTasteCount * 15) : 18
  const budgetScore = budgetOverlaps(dish, payload) ? 20 : 6
  const mealScore = mealMatches(dish, payload) ? 15 : 4
  const distance = restaurant ? restaurant.distanceMeters : null
  const distanceLimit = toNumber(profile.distanceLimitMeters, 1000)
  const distanceScore = typeof distance === 'number'
    ? (distance <= distanceLimit ? 15 : 5)
    : 8
  const recentScore = getRecentPenalty(dish, restaurant) ? 0 : 10
  const randomScore = Math.floor(Math.random() * 10)
  return tasteScore + budgetScore + mealScore + distanceScore + recentScore + randomScore
}

function decorateRestaurants(payload, profile) {
  return getRestaurants()
    .filter((item) => item.status !== 'inactive')
    .map((item) => {
      const distance = distanceMeters(payload.location, item)
      return {
        ...item,
        distanceMeters: typeof distance === 'number' ? distance : item.distanceMeters
      }
    })
    .filter((item) => {
      if (payload.mealMode === 'cook') return false
      if (typeof item.distanceMeters !== 'number') return true
      return item.distanceMeters <= toNumber(profile.distanceLimitMeters, 50000)
    })
}

function buildReasons(payload, profile, dish, restaurant) {
  const reasons = []
  reasons.push(`符合你的 ${Math.round(toNumber(payload.budgetMinCent, profile.budgetMinCent) / 100)}-${Math.round(toNumber(payload.budgetMaxCent, profile.budgetMaxCent) / 100)} 元预算`)

  if (restaurant && typeof restaurant.distanceMeters === 'number') {
    reasons.push(`距离你 ${restaurant.distanceMeters} 米`)
  } else if (payload.mealMode === 'cook') {
    reasons.push('这顿适合自己做，省心又可控')
  } else {
    reasons.push('不开定位也能先给你菜品灵感')
  }

  const selectedTags = payload.tasteTags || profile.tasteTags || []
  const dishTags = [].concat(dish.tags || [], dish.tasteTags || [])
  const matchedTags = selectedTags.filter((tag) => dishTags.indexOf(tag) >= 0)
  if (matchedTags.length) {
    reasons.push(`命中 ${matchedTags.join('、')} 口味`)
  } else {
    reasons.push('最近没吃过，适合换换口味')
  }

  return reasons
}

function pickRecommendation(payload = {}) {
  const profile = getProfile()
  const mergedPayload = {
    mealMode: (payload.mealMode || profile.mealModes[0] || 'dine_in'),
    mealPeriod: payload.mealPeriod,
    budgetMinCent: toNumber(payload.budgetMinCent, profile.budgetMinCent),
    budgetMaxCent: toNumber(payload.budgetMaxCent, profile.budgetMaxCent),
    peopleCount: toNumber(payload.peopleCount, 1),
    tasteTags: Array.isArray(payload.tasteTags) ? payload.tasteTags : profile.tasteTags,
    location: payload.location || null
  }
  const blacklist = getBlacklist()
  const restaurants = decorateRestaurants(mergedPayload, profile)
  const candidates = []

  getDishes()
    .filter((dish) => !hasBlockedTag(dish, profile, blacklist))
    .filter((dish) => budgetOverlaps(dish, mergedPayload))
    .filter((dish) => peopleMatches(dish, mergedPayload))
    .filter((dish) => mealMatches(dish, mergedPayload))
    .forEach((dish) => {
      const restaurantPool = restaurants.length ? restaurants : [null]
      restaurantPool.forEach((restaurant) => {
        candidates.push({
          dish,
          restaurant,
          score: scoreCandidate(dish, restaurant, mergedPayload, profile)
        })
      })
    })

  const pool = candidates.length ? candidates : getDishes().map((dish) => ({
    dish,
    restaurant: restaurants[0] || null,
    score: scoreCandidate(dish, restaurants[0] || null, mergedPayload, profile)
  }))

  pool.sort((a, b) => b.score - a.score)
  const top = pool.slice(0, Math.min(4, pool.length))
  const picked = top[Math.floor(Math.random() * top.length)]
  const result = {
    id: makeId('record'),
    recordId: makeId('record'),
    dish: clone(picked.dish),
    restaurant: picked.restaurant ? clone(picked.restaurant) : null,
    score: Math.min(99, Math.round(picked.score)),
    reasons: buildReasons(mergedPayload, profile, picked.dish, picked.restaurant),
    action: 'recommended',
    context: mergedPayload,
    createdAt: new Date().toISOString()
  }

  saveHistory([result].concat(getHistory()))
  return result
}

function sendRecommendationFeedback(recordId, action) {
  const history = getHistory()
  const index = history.findIndex((item) => item.recordId === recordId || item.id === recordId)
  if (index < 0) return {}

  const record = {
    ...history[index],
    action,
    updatedAt: new Date().toISOString()
  }
  history[index] = record
  saveHistory(history)

  if (action === 'favorited') {
    const favorites = getFavorites()
    const exists = favorites.some((item) => item.recordId === record.recordId)
    if (!exists) {
      saveFavorites([{
        id: makeId('fav'),
        recordId: record.recordId,
        dish: record.dish,
        restaurant: record.restaurant,
        createdAt: new Date().toISOString()
      }].concat(favorites))
    }
  }

  if (action === 'rejected' && record.dish) {
    const blacklist = getBlacklist()
    const exists = blacklist.some((item) => item.targetType === 'dish' && item.targetValue === record.dish.id)
    if (!exists) {
      write(LOCAL_KEYS.BLACKLIST, [{
        id: makeId('black'),
        targetType: 'dish',
        targetValue: record.dish.id,
        reason: '不想吃',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(daysAgo(-3)).toISOString()
      }].concat(blacklist))
    }
  }

  return {}
}

function getRecommendationHistory() {
  return { items: getHistory() }
}

function listLocations() {
  return { items: read(LOCAL_KEYS.LOCATIONS, []) }
}

function createLocation(data) {
  const item = {
    id: makeId('loc'),
    ...data,
    createdAt: new Date().toISOString()
  }
  write(LOCAL_KEYS.LOCATIONS, [item].concat(read(LOCAL_KEYS.LOCATIONS, [])))
  return item
}

function updateLocation(id, data) {
  const locations = read(LOCAL_KEYS.LOCATIONS, [])
  const index = locations.findIndex((item) => item.id === id)
  if (index < 0) throw new Error('常用地点不存在')
  locations[index] = { ...locations[index], ...data, updatedAt: new Date().toISOString() }
  write(LOCAL_KEYS.LOCATIONS, locations)
  return locations[index]
}

function deleteLocation(id) {
  return write(LOCAL_KEYS.LOCATIONS, read(LOCAL_KEYS.LOCATIONS, []).filter((item) => item.id !== id))
}

module.exports = {
  getLocalUser,
  getProfile,
  updateProfile,
  listLocations,
  createLocation,
  updateLocation,
  deleteLocation,
  listRestaurants,
  getRestaurant,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  listFavorites,
  createFavorite,
  deleteFavorite,
  listBlacklist,
  createBlacklistItem,
  deleteBlacklistItem,
  pickRecommendation,
  sendRecommendationFeedback,
  getRecommendationHistory
}
