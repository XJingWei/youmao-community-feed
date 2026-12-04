<script setup>
import { computed, ref, watch } from 'vue'
import { getPage, loadPosts, savePosts, topics } from './feed.js'

const storage = {
  getItem: key => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value)
}
const posts = ref(loadPosts(storage))
const selectedTopic = ref('')
const composer = ref(null)
const title = ref('')
const body = ref('')
const topic = ref(topics[0].id)
const commentDrafts = ref({})
const openComments = ref({})
const lastShown = ref(null)
const message = ref('')
const storageWarning = ref('')
const firstPage = computed(() => getPage(posts.value, { topic: selectedTopic.value }))
const visiblePosts = computed(() => lastShown.value === null
  ? firstPage.value.items
  : getPage(posts.value, { topic: selectedTopic.value, limit: posts.value.length }).items
    .filter(post => post.id >= lastShown.value))
const nextPage = computed(() => {
  const last = visiblePosts.value.at(-1)
  return last ? getPage(posts.value, { topic: selectedTopic.value, before: last.id }) : { items: [] }
})

watch(posts, value => {
  storageWarning.value = savePosts(storage, value) ? '' : '浏览器存储不可用，刷新后本次修改会消失。'
}, { deep: true })

function selectTopic(id) {
  selectedTopic.value = id
  lastShown.value = null
}

function showComposer() {
  topic.value = selectedTopic.value || topics[0].id
  composer.value.showModal()
}

function publish() {
  if (!title.value.trim() || !body.value.trim()) {
    message.value = '请填写标题和正文。'
    return
  }
  posts.value.unshift({
    id: Math.max(0, ...posts.value.map(post => post.id)) + 1,
    title: title.value.trim(), body: body.value.trim(), topic: topic.value,
    author: '我', likes: 0, liked: false, comments: []
  })
  selectTopic(topic.value)
  title.value = ''
  body.value = ''
  composer.value.close()
  message.value = '动态已发布。'
}

function toggleLike(post) {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

function addComment(post) {
  const draft = commentDrafts.value[post.id]?.trim()
  if (!draft) return
  post.comments.push(draft)
  commentDrafts.value[post.id] = ''
  message.value = '评论已发布。'
}
</script>

<template>
  <header class="topbar">
    <div class="frame topbar-inner">
      <a class="brand" href="./"><span class="mark" aria-hidden="true">✦</span> 友猫社区</a>
      <a class="source" href="https://github.com/XJingWei/youmao-community-feed">查看源码 ↗</a>
    </div>
  </header>

  <main class="frame">
    <section class="hero" aria-labelledby="feed-heading">
      <div>
        <h1 id="feed-heading">兴趣社区动态</h1>
        <p>分享日常、交流经验，发现社区里的新话题。</p>
      </div>
      <button class="primary" type="button" @click="showComposer">＋ 发布动态</button>
    </section>

    <nav class="topics" aria-label="话题筛选">
      <button type="button" :aria-pressed="!selectedTopic" @click="selectTopic('')">全部动态</button>
      <button v-for="item in topics" :key="item.id" type="button" :aria-pressed="selectedTopic === item.id"
        @click="selectTopic(item.id)">{{ item.icon }} {{ item.name }}</button>
    </nav>

    <p v-if="storageWarning" role="alert">{{ storageWarning }}</p>
    <p class="sr-only" role="status">{{ message }}</p>
    <section aria-label="动态列表" class="posts">
      <article v-for="post in visiblePosts" :key="post.id" class="post">
        <div class="byline">
          <span class="avatar" aria-hidden="true">{{ post.author.slice(0, 1) }}</span>
          <span>{{ post.author }}</span>
          <span class="tag">{{ topics.find(item => item.id === post.topic)?.name }}</span>
        </div>
        <h2>{{ post.title }}</h2>
        <p class="body">{{ post.body }}</p>
        <div class="actions">
          <button type="button" :aria-pressed="post.liked" @click="toggleLike(post)">♡ 点赞 {{ post.likes }}</button>
          <button type="button" :aria-expanded="!!openComments[post.id]" :aria-controls="'comments-' + post.id"
            @click="openComments[post.id] = !openComments[post.id]">评论 {{ post.comments.length }}</button>
        </div>
        <div :id="'comments-' + post.id" v-show="openComments[post.id]" class="comments">
          <ul v-if="post.comments.length">
            <li v-for="(comment, index) in post.comments" :key="index">{{ comment }}</li>
          </ul>
          <form class="comment-form" @submit.prevent="addComment(post)">
            <label class="sr-only" :for="'comment-' + post.id">写评论</label>
            <input :id="'comment-' + post.id" v-model="commentDrafts[post.id]" placeholder="写评论…" maxlength="200" required>
            <button type="submit">发送</button>
          </form>
        </div>
      </article>
    </section>

    <button v-if="nextPage.items.length" class="more" type="button" @click="lastShown = nextPage.items.at(-1).id">加载更多动态</button>
    <p class="footnote">演示数据保存在当前浏览器。</p>

    <dialog ref="composer" aria-labelledby="composer-heading">
      <form class="composer" @submit.prevent="publish">
        <h2 id="composer-heading">发布动态</h2>
        <label>话题<select v-model="topic"><option v-for="item in topics" :key="item.id" :value="item.id">{{ item.name }}</option></select></label>
        <label>标题<input v-model="title" maxlength="60" required autofocus></label>
        <label>正文<textarea v-model="body" rows="5" maxlength="1000" required></textarea></label>
        <p v-if="message === '请填写标题和正文。'" role="alert">{{ message }}</p>
        <div class="actions">
          <button type="button" @click="composer.close()">取消</button>
          <button class="primary" type="submit">发布</button>
        </div>
      </form>
    </dialog>
  </main>
</template>
