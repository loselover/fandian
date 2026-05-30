function formatCent(value) {
  if (typeof value !== 'number') return ''
  return `${Math.round(value / 100)}元`
}

function formatBudgetRange(minCent, maxCent) {
  if (typeof minCent !== 'number' || typeof maxCent !== 'number') return ''
  if (minCent <= 0 && maxCent >= 200000) return '不限'
  if (minCent <= 0) return `${Math.round(maxCent / 100)}元内`
  if (maxCent >= 200000) return `${Math.round(minCent / 100)}元以上`
  return `${Math.round(minCent / 100)}-${Math.round(maxCent / 100)}元`
}

function formatDistance(meters) {
  if (typeof meters !== 'number') return ''
  if (meters < 1000) return `${Math.round(meters)}m`
  return `${(meters / 1000).toFixed(1)}km`
}

function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  const hour = `${date.getHours()}`.padStart(2, '0')
  const minute = `${date.getMinutes()}`.padStart(2, '0')
  return `${month}-${day} ${hour}:${minute}`
}

function normalizeListPayload(data, keys = ['items', 'records', 'favorites', 'restaurants']) {
  if (Array.isArray(data)) return data
  if (!data || typeof data !== 'object') return []

  for (let index = 0; index < keys.length; index += 1) {
    const value = data[keys[index]]
    if (Array.isArray(value)) return value
  }

  return []
}

module.exports = {
  formatCent,
  formatBudgetRange,
  formatDistance,
  formatDateTime,
  normalizeListPayload
}
