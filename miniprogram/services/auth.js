const { STORAGE_KEYS } = require('../config/constants')
const { getLocalUser } = require('./local-store')

function loginWithWechat() {
  const user = getLocalUser()
  const token = 'local-only-token'
  wx.setStorageSync(STORAGE_KEYS.TOKEN, token)
  getApp().globalData.token = token
  getApp().globalData.user = user
  return Promise.resolve({ token, user })
}

async function ensureLogin() {
  return loginWithWechat()
}

module.exports = {
  ensureLogin,
  loginWithWechat
}
