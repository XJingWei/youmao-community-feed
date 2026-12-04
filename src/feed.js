export const topics = [
  { id: 'daily', name: '生活日常', icon: '☀' },
  { id: 'guides', name: '经验分享', icon: '✦' },
  { id: 'help', name: '互助问答', icon: '?' },
  { id: 'events', name: '同城活动', icon: '◎' }
]

const samples = [
  ['早班电车', 'daily', '下班后，我找到了一条新的散步路线', '从旧街拐进河边步道，大约二十分钟就能走到车站。傍晚人少，可以慢慢看一会儿日落。', 12],
  ['栗子手记', 'guides', '第一次办线下读书会，我准备了什么', '先做报名表，再发一个有三个问题的阅读提纲。留出半小时给大家自由聊，反而比预设流程自然。', 8],
  ['周末备忘录', 'help', '大家如何整理收藏过的资料？', '收藏夹已经积了几百条，希望能按主题回顾。你们用标签、文件夹，还是简单的笔记列表？', 4],
  ['纸箱研究员', 'daily', '把旧纸箱改成了桌面收纳', '量好抽屉尺寸，再裁成三格。用一张旧挂历盖住外层，刚好能装下散落在桌面的小物件。', 6],
  ['沿河书店', 'events', '周日社区交换书，带来一本带走一本', '地点在社区服务中心二楼。书上可以夹一张便签，写写你为什么想把这本书推荐给别人。', 15],
  ['阿白今天不熬夜', 'help', '适合十人左右的破冰活动有哪些？', '下周有一场小型交流会，有些人第一次见面。希望破冰环节五分钟左右，大家愿意开口就好。', 3]
]

const storageKey = 'youmao-community-feed:v1'

export function initialPosts() {
  return samples.map(([author, topic, title, body, likes], index) => ({
    id: samples.length - index, author, topic, title, body, likes,
    liked: false, comments: []
  }))
}

export function loadPosts(storage) {
  try {
    const saved = JSON.parse(storage.getItem(storageKey))
    if (Array.isArray(saved) && saved.length && saved.every(post => Number.isSafeInteger(post?.id) &&
      typeof post.title === 'string' && Array.isArray(post.comments))) return saved
  } catch {
    // Storage can be unavailable or contain invalid JSON.
  }
  return initialPosts()
}

export function savePosts(storage, posts) {
  try {
    storage.setItem(storageKey, JSON.stringify(posts))
    return true
  } catch {
    return false
  }
}

export function getPage(posts, { topic = '', before = Infinity, limit = 4 } = {}) {
  const matching = posts.filter(post => post.id < before && (!topic || post.topic === topic))
    .sort((left, right) => right.id - left.id)
  const items = matching.slice(0, limit)
  return { items, cursor: matching.length > limit ? items.at(-1).id : null }
}
