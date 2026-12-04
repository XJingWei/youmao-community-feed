import test from 'node:test'
import assert from 'node:assert/strict'
import { getPage, initialPosts, loadPosts, savePosts } from './feed.js'

test('cursor stays stable when a newer post is inserted between requests', () => {
  const posts = initialPosts()
  const first = getPage(posts, { limit: 2 })
  posts.unshift({ id: 7, topic: 'daily' })
  const second = getPage(posts, { limit: 2, before: first.cursor })
  assert.deepEqual(first.items.map(post => post.id), [6, 5])
  assert.deepEqual(second.items.map(post => post.id), [4, 3])
  assert.deepEqual(getPage(posts, { topic: 'events' }).items.map(post => post.id), [2])
})

test('storage restores posts and falls back to fixtures if unavailable', () => {
  const data = new Map()
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) }
  const posts = initialPosts()
  posts[0].comments.push('演示评论')
  assert.equal(savePosts(storage, posts), true)
  assert.deepEqual(loadPosts(storage), posts)
  assert.deepEqual(loadPosts({ getItem: () => '{' }), initialPosts())
  assert.equal(savePosts({ setItem: () => { throw Error('quota') } }, posts), false)
})
