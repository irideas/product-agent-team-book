import { h } from 'vue'
import { Content } from 'vitepress'

// Leave a useful standalone not-found page. Normal reading is statically
// assembled in buildEnd and requires neither Vue hydration nor a CDN.
export default { Layout: () => h('main', [
  h('a', { href:'/2.0/' }, '返回本版首页'),
  h(Content)
]) }
