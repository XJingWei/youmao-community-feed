# 友猫社区动态 · Youmao Community Feed

基于 Vue 3 和 Vite 的开源社区动态（Feed）前端，适用于兴趣社区、论坛和同城活动。实现话题筛选、文字发帖、点赞、评论和游标分页，克隆后即可运行。

[在线演示](https://xjingwei.github.io/youmao-community-feed/) · [English](README.en.md) · [友猫产品界面](docs/youmao-product.md)

![友猫社区动态演示，包含话题筛选、动态卡片、点赞和评论入口](docs/community-feed.webp)

## 快速开始

需要 Node.js 22.18+（22.x）或 24.12+。

```bash
git clone https://github.com/XJingWei/youmao-community-feed.git
cd youmao-community-feed
npm ci
npm run dev
```

打开终端显示的本地地址。可以切换话题、发布一条动态、点赞和评论，刷新后验证数据保留。运行 `npm test` 验证分页与存储行为，运行 `npm run build` 生成静态文件。

## 实现

- `src/feed.js` 实现样例数据、游标查询和本地存储。游标以最后一条动态 ID 为边界，加载期间插入更新的动态时，下一页仍从原游标继续。
- `src/App.vue` 负责话题切换、动态列表和发布交互。切换话题时重置当前分页。
- 演示在浏览器的 `localStorage` 内保存数据。接入服务端时，可以将动态查询换成接受话题和游标的 API，再把发帖和互动接到相应的写接口。

## 友猫开源项目

这个示例由友猫社区维护。需要给社区增加线下活动或帖子审核时，可以查看 [社区活动报名 API](https://github.com/XJingWei/youmao-community-events-api) 和 [社区内容审核工具](https://github.com/XJingWei/youmao-content-moderation)。接入时遇到具体问题，欢迎在当前仓库提交 Issue 并附上复现步骤。

代码采用 [MIT](LICENSE) 许可。产品界面图片的使用说明见 [友猫产品界面](docs/youmao-product.md)。
