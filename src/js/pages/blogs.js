// Blogs index page.
import '../parts/site.js'
import '../parts/header.js'
import { initListSearch } from '../parts/list-search.js'

initListSearch('.blog-card', { en: 'Search blog posts', zh: '搜索博客文章' }, card => {
  const fields = card.querySelectorAll('.blog-card-title, .blog-card-desc, .blog-tag')
  return Array.from(fields, field => field.textContent).join(' ')
})
