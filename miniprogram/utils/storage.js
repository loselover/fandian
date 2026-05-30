function getStorage(key, fallback = null) {
  const value = wx.getStorageSync(key)
  return value === '' ? fallback : value
}

function setStorage(key, value) {
  wx.setStorageSync(key, value)
}

function removeStorage(key) {
  wx.removeStorageSync(key)
}

module.exports = {
  getStorage,
  setStorage,
  removeStorage
}

