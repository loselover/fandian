const { STORAGE_KEYS } = require('./config/constants')

App({
  onLaunch() {
    const token = wx.getStorageSync(STORAGE_KEYS.TOKEN)
    const profile = wx.getStorageSync(STORAGE_KEYS.USER_PROFILE)

    this.globalData.token = token || ''
    this.globalData.profile = profile || null
  },

  globalData: {
    token: '',
    user: null,
    profile: null
  }
})
