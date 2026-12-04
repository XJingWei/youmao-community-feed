# 友猫社区动态 · Vue 3 社区 / 论坛 Feed 前端

[在线演示](https://xjingwei.github.io/youmao-community-feed/) · [English](README.en.md)

## 项目介绍

友猫社区动态是一个基于 **Vue 3 和 Vite** 的开源社区 Feed 示例，适合兴趣社区、论坛、同城交流和品牌会员社区。仓库包含完整的动态浏览和互动流程，开发者可以直接运行，或把动态卡片、话题切换和游标分页接到自己的社区应用。

友猫社区产品覆盖移动端 App、小程序和 H5，包含图文和视频动态、话题、圈子、问答、点赞与评论，以及即时通讯和运营管理等模块。具体界面和版本功能可在产品演示与文档中查看。

## 项目演示

- **开源前端演示**：[体验话题筛选、发帖、点赞和评论](https://xjingwei.github.io/youmao-community-feed/)
- **友猫社区产品**：可通过 [Web](https://www.youmao.pro/) 体验，也可以用下方二维码访问 App、小程序和 H5。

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


## 项目截图

### 开源动态前端

![开源动态示例，包含话题标签、发帖入口、动态列表、点赞和评论](./docs/community-feed.webp)

### 友猫社区产品界面

左图是社区首页与发现入口，右图是个人中心。完整长图还包含广场、圈子、消息和其他产品模块。

| 社区首页与发现 | 个人中心 |
| --- | --- |
| [![友猫社区首页，含发现、内容流与社区功能导航](./docs/youmao/product-discovery.webp)](./docs/youmao/youmao-v2-1.webp) | [![友猫社区个人中心，含个人资料、互动和服务入口](./docs/youmao/product-member.webp)](./docs/youmao/youmao-v2-2.webp) |

<details>
<summary>展开两张完整的友猫社区 V2 产品长图</summary>

![友猫社区 V2 产品长图一，展示首页、内容流、圈子和问答等模块](./docs/youmao/youmao-v2-1.webp)

![友猫社区 V2 产品长图二，展示个人中心、消息互动与其他模块](./docs/youmao/youmao-v2-2.webp)

</details>

[查看完整长图一](./docs/youmao/youmao-v2-1.webp) · [查看完整长图二](./docs/youmao/youmao-v2-2.webp)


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

## 软件架构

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

## 相关开源项目

- 社区活动报名 API · [GitHub](https://github.com/XJingWei/youmao-community-events-api) · [Gitee](https://gitee.com/hjw_Blog/youmao-community-events-api)
- 社区内容审核工具 · [GitHub](https://github.com/XJingWei/youmao-content-moderation) · [Gitee](https://gitee.com/hjw_Blog/youmao-content-moderation)

## 交流与许可

代码问题欢迎通过当前仓库的 Issues 提交，附上运行环境和复现步骤。产品功能、源码和接入咨询可扫上面的友猫微信二维码。

示例代码采用 [MIT 许可](LICENSE)。友猫产品图与二维码由友猫提供，保留相关权利。
