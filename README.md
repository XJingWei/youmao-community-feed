# 友猫社区动态 · 社区论坛前端与 Feed 信息流

[访问友猫官网](https://www.chongyou.info/) · [English](README.en.md)

## 项目介绍

**友猫产品技术架构**　前端采用 uni-app，覆盖 Android、iOS、微信小程序和 H5。后端采用 Java Spring Boot 微服务架构。

友猫是一套面向兴趣社区、垂直论坛和品牌用户社区的多端社区产品。用户可以在首页和广场发现图文、短视频和文章，通过话题、圈子和问答找到相关内容，也可以关注作者、收藏帖子、点赞评论或发起私聊。运营方可在后台配置首页入口、话题、圈子与公告，并管理帖子和评论。

### 社区论坛、兴趣圈子和用户运营场景

| 场景 | 在友猫产品中的用法 |
| --- | --- |
| 兴趣社区和垂直论坛 | 按兴趣创建圈子、用话题聚合动态，让用户发帖交流或通过问答积累可搜索的内容 |
| 同城社区和活动社群 | 在动态广场发布活动通知、交流现场体验，成员可以评论互动或通过即时通讯继续联络 |
| 品牌和会员社区 | 用图文、视频和公告发布内容，结合消息、签到、积分或会员权益持续运营 |
| 知识分享和问答社区 | 用文章沉淀经验，以问答整理常见问题，再把内容归入相应的话题或圈子 |

### 本仓库的社区动态示例

这个独立示例使用 Vue 3 / Vite 实现可本地运行的 Web 动态流。可直接体验话题筛选、文字发帖、点赞、评论和游标分页，也可以将列表和发布表单接入自己的论坛 API。代码使用本地数据，适合先验证移动端与桌面端的交互，再接入登录、图文上传、视频或远端存储。

## 项目演示

- [访问友猫官网，查看产品演示、功能及下载入口](https://www.chongyou.info/)
- [打开友猫 Web 端](https://www.youmao.pro/)，或使用下方二维码体验 App、小程序和手机 H5。

**扫码联系与体验**

<table>
  <thead>
    <tr>
      <th>友猫微信 · 技术交流与产品咨询</th>
      <th>App 体验</th>
      <th>微信小程序</th>
      <th>手机 H5</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><img width="155" src="./docs/youmao/wechat.png" alt="友猫微信联系二维码"></td>
      <td align="center"><a href="https://app.youmao.pro/"><img width="125" src="./docs/youmao/app-qr.png" alt="友猫 App 体验二维码"></a></td>
      <td align="center"><img width="125" src="./docs/youmao/mini-qr.jpg" alt="友猫微信小程序码"></td>
      <td align="center"><a href="https://m.youmao.pro/"><img width="125" src="./docs/youmao/h5-qr.png" alt="友猫手机 H5 体验二维码"></a></td>
    </tr>
  </tbody>
</table>

## 相关链接

- [宠友信息官网](https://www.chongyou.info/)
- [友猫社区 Web 演示](https://www.youmao.pro/)
- [友猫社区功能文档及白皮书](https://www.yuque.com/ecvnlg/bi6m7t)
- [友猫社区原项目介绍](https://gitee.com/hjw_Blog/social-app)

## 功能介绍

| 模块 | 功能与交互 |
| --- | --- |
| 社区动态列表 | 展示作者、话题、标题和正文。可浏览生活日常、经验分享、互助问答和同城活动等示例话题 |
| 话题筛选 | 点击话题只看该分类的动态，切换筛选时回到第一页 |
| 动态发布 | 在表单中选择话题并填写标题和正文。发布后切换到所选话题，新动态显示在列表顶部 |
| 点赞与评论 | 支持切换点赞状态、展开评论列表和提交评论，计数随操作更新 |
| 游标分页 | 按动态 ID 倒序加载，以当前页末尾的 ID 作为下一页边界。插入更新的动态时，原游标仍能继续读取较旧的内容 |
| 浏览器存储 | 演示动态、点赞和评论保存到本地。刷新后可继续查看，存储不可用时页面会提示 |
| 移动端适配 | 桌面宽屏双列展示，窄屏单列展示，保留同一套发布与互动入口 |

## 开源示例架构

| 位置 | 职责 |
| --- | --- |
| `src/App.vue` | 动态列表、筛选状态、发布表单与评论交互 |
| `src/feed.js` | 样例数据、话题配置、游标读取和本地存储 |
| `src/styles.css` | 页面布局、表单和窄屏样式 |
| `src/feed.test.js` | 验证插入动态后的游标边界，以及本地存储读取和回退 |

示例通过 `localStorage` 运行。接入多人社区时，可以把列表查询替换为接收话题和游标的 API，再分别接上发帖、点赞及评论接口。

## 快速开始

需要 Node.js 22.18+（22.x）或 24.12+。

```bash
git clone https://github.com/XJingWei/youmao-community-feed.git
cd youmao-community-feed
npm ci
npm run dev
```

浏览器打开终端显示的地址。先切换话题，再发一条动态并尝试点赞和评论，刷新页面即可检查本地数据保留情况。

```bash
npm test
npm run build
```

构建结果位于 `dist/`，可部署到静态站点。

## 社区前端接入问题

### 如何接入自己的论坛或社交 App 后端？

现有列表以话题和动态 ID 为分页条件。可以让后端接收 `topic`、`before` 和 `limit`，返回动态列表与下一页游标。发帖、点赞和评论各自接入写接口，刷新时从服务端获取真实计数。

### 示例适合拿来做哪些前端功能？

可复用动态卡片、话题筛选和分页交互，作为社区首页、圈子内动态列表或论坛的移动端内容流。媒体上传、关注关系、评论回复等功能可根据所接入的服务补充。

## 相关开源项目

- 社区活动报名 API · [GitHub](https://github.com/XJingWei/youmao-community-events-api) · [Gitee](https://gitee.com/hjw_Blog/youmao-community-events-api)
- 社区内容审核工具 · [GitHub](https://github.com/XJingWei/youmao-content-moderation) · [Gitee](https://gitee.com/hjw_Blog/youmao-content-moderation)

## 交流与许可

代码问题欢迎通过当前仓库的 Issues 提交，附上运行环境和复现步骤。产品功能、源码和接入咨询可扫上面的友猫微信二维码。

示例代码采用 [MIT 许可](LICENSE)。友猫产品图与二维码由友猫提供，保留相关权利。

## 项目截图

以下两张长图来自友猫社区 V2 产品资料，展示移动端的首页、内容广场、圈子、个人中心、即时通讯及运营入口。

![友猫社区 V2 产品长图一，展示社区首页、内容信息流、话题圈子与问答入口](./docs/youmao/youmao-v2-1.webp)

![友猫社区 V2 产品长图二，展示社区个人中心、即时通讯、消息与运营模块](./docs/youmao/youmao-v2-2.webp)
