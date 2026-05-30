# 开饭转盘

开饭转盘是一个微信原生小程序，用来帮助用户在饭点快速决定这一顿吃什么。

当前版本为**纯本地小程序**：所有数据通过 `wx.setStorageSync` 落在本机，不连接任何后端，不需要登录账号。

## 项目结构

```text
assets/      小程序头像和设计素材
docs/        产品与开发文档
miniprogram/ 微信原生小程序前端
```

## 技术栈

- 微信原生小程序：WXML + WXSS + JavaScript
- 数据持久化：`wx.setStorageSync`，统一经过 `miniprogram/services/local-store.js`
- 定位：`wx.getLocation` / `wx.openLocation`
- 构建：微信开发者工具原生构建，无 npm / 无打包

## 运行

1. 用**微信开发者工具**打开 `miniprogram/` 目录。
2. AppID：`wxfa375f32d8b2095f`（见 `miniprogram/project.config.json`）。
3. 编译后直接在模拟器或真机预览。

## 文档

- [需求文档](docs/需求文档.md)
- [前端开发文档](docs/前端开发文档.md)
