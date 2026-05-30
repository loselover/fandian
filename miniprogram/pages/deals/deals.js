const COUPONS = [
  {
    id: 'jd_takeaway',
    brand: '京东外卖',
    icon: '京',
    title: '京东外卖',
    mainText: '满减红包限时领',
    description: '适合午餐、晚餐前先看一眼',
    meta: '京东购物/秒送入口',
    theme: 'theme-red',
    appId: 'wx91d27dbf599dff74',
    path: ''
  },
  {
    id: 'eleme_red_packet',
    brand: '饿了么',
    icon: '饿',
    title: '饿了么红包',
    mainText: '外卖红包天天领',
    description: '点外卖前先试试手气',
    meta: '红包入口',
    theme: 'theme-blue',
    appId: 'wxece3a9a4c82f58c9',
    path: 'ele-recommend-price/pages/guest/index'
  },
  {
    id: 'meituan_takeaway',
    brand: '美团外卖',
    icon: '美',
    title: '美团外卖红包',
    mainText: '附近美食优惠',
    description: '转到想吃的，再去看看券',
    meta: '外卖优惠',
    theme: 'theme-yellow',
    appId: 'wxde8ac0a21135c07d',
    path: ''
  }
]

Page({
  data: {
    coupons: COUPONS
  },

  onTapCoupon(event) {
    const id = event.currentTarget.dataset.id
    const coupon = COUPONS.find((item) => item.id === id)
    if (!coupon) return

    if (!coupon.appId) {
      wx.showModal({
        title: '需要配置 appId',
        content: `请先把 ${coupon.brand} 的真实小程序 appId 填到优惠配置和 app.json 白名单中。`,
        showCancel: false
      })
      return
    }

    wx.navigateToMiniProgram({
      appId: coupon.appId,
      path: coupon.path,
      fail: () => {
        wx.showToast({ title: '跳转失败，请检查 appId', icon: 'none' })
      }
    })
  }
})
