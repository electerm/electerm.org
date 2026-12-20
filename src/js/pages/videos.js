// Videos index page.
import '../parts/site.js'
import '../parts/header.js'
import '../parts/video-lang.js'
import { initListSearch } from '../parts/list-search.js'

initListSearch('.video-card', { en: 'Search videos', zh: '搜索视频' }, card => {
  const { titleEn, titleZh } = card.querySelector('.video-card-title').dataset
  return [titleEn, titleZh].join(' ')
})
