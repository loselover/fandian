# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概览

**开饭转盘**：微信原生小程序，帮用户在饭点决定吃什么。本目录 (`miniprogram/`) 是前端，仓库根目录还有 `docs/`（产品与开发文档）。**当前版本是纯本地小程序**——所有数据落在 `wx.setStorageSync`，没有后端。

技术栈固定为微信原生：WXML + WXSS + JavaScript ES2022，**禁止引入 Taro / uni-app / 第三方 UI 库 / 微信云开发**（见 `docs/前端开发文档.md` §2）。

## 构建与调试

无 npm / 无构建脚本 / 无测试套件。开发流程：

1. 用**微信开发者工具**打开 `miniprogram/` 目录（`project.config.json` 的 `srcMiniprogramRoot` 即此目录）。
2. AppID：`wxfa375f32d8b2095f`。
3. 修改 WXML/WXSS/JS 后 IDE 自动热重载；调试日志看 IDE Console。

没有 lint / test 命令——审查靠人工 + 真机预览。

## 关键架构

当前小程序通过 `services/request.js` 调用后端 API，登录态存入 `KAIFAN_AUTH_TOKEN`。转盘页在后端不可用时会用当前本地转盘菜单兜底弹出一个菜品灵感，保证核心体验不断。

## 推荐算法

核心评分逻辑在 `services/local-store.js::pickRecommendation`。流程：

1. 用 `getProfile()` 合并用户偏好与请求 payload，缺省值由 `DEFAULT_PROFILE` 提供。
2. `getDishes()` 拿菜品库（`DEFAULT_DISHES` 内置 12 道）→ 顺序过滤：黑名单（`hasBlockedTag`）、预算重叠（`budgetOverlaps`）、人数（`peopleMatches`）、餐段（`mealMatches`）。
3. `decorateRestaurants()` 给每家餐厅算距离（Haversine 公式，见 `distanceMeters`），并按 `profile.distanceLimitMeters` 过滤；`mealMode === 'cook'` 时不附带餐厅。
4. 笛卡尔积 `dish × restaurant` 形成 candidate 池，每个用 `scoreCandidate` 打分（口味 30 / 预算 20 / 餐段 15 / 距离 15 / 近期惩罚 10 / 随机 10）。
5. 取分数 Top-4，**随机挑一个**返回（避免每次都给同一道菜）。
6. 转盘结果在首页弹窗展示，不跳转结果页。

`sendRecommendationFeedback(recordId, action)` 用于把“就吃这个”等反馈同步给后端。没有后端 `recordId` 的本地兜底结果不提交反馈。

## 数据约定（容易踩坑）

- **金额一律以分（cent）为整数存储和传递**，字段名带 `Cent` 后缀（`budgetMinCent`、`avgPriceCent`）；UI 展示走 `utils/format.js::formatCent` / `formatBudgetRange` 转成元。
- **距离一律以米存储**，UI 展示走 `utils/format.js::formatDistance`（<1000m 用 m，否则 km）。
- 当前小程序不采集用户实时位置；如后续重新启用附近推荐，再补充定位接口和隐私配置。
- **本地存储 key 全部在 `config/constants.js::STORAGE_KEYS` 和 `local-store.js::LOCAL_KEYS` 定义**，都以 `KAIFAN_` 开头；新增 key 时统一加到这里，不要散落字面量。
- 餐段枚举：`breakfast / lunch / afternoon_tea / dinner / late_night`（见 `MEAL_PERIODS`），`utils/meal-period.js::getCurrentMealPeriod` 按小时映射。

## 页面与导航

`app.json` 的 `pages` 顺序固定，**首项必须是 `pages/index/index`**：

| 页面 | 路径 | 在 tabBar |
|---|---|---|
| 首页（转盘） | `pages/index/index` | ✓ |
| 发现优惠 | `pages/deals/deals` | ✓ |

页面跳转：tabBar 页用 `wx.switchTab`。转盘结果不使用页面跳转，直接在 `pages/index/index` 内部弹窗展示。优惠页点击卡片使用 `wx.navigateToMiniProgram`，必须在 `app.json::navigateToMiniProgramAppIdList` 配置目标小程序真实 appId。

## 反馈 action 命名

按钮 → action 映射（见 `constants.js::ACTION_TEXT`）：`recommended / rerolled / favorited / rejected / accepted`。修改这一组字符串会破坏本地历史数据兼容性。

## 组件约定

- 命名 kebab-case，目录 `components/<name>/` 下含 `.wxml/.wxss/.js/.json` 四件套。
- 父→子用 `properties`，子→父用 `triggerEvent`。
- **组件不直接调 service / 不直接读写 globalData**——所有业务数据由页面注入。

## 样式与文案

主色 `#EF4136`（红）、辅 `#FFB642`（橙）、底色 `#FFF7E8`；页面边距 `32rpx`，主按钮 `96rpx` 高，卡片圆角 `16rpx`。详见 `app.wxss` 的全局 class（`.primary-button` / `.plain-button` / `.section` / `.chip-row` 等可直接复用）。

固定 UI 文案见 `docs/前端开发文档.md` §11，例如首页核心动作必须叫"转一转"。当前版本不再保留历史页和推荐结果页。
