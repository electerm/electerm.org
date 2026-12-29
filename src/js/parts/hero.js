// Type the translated feature names as text, keeping the full label's space
// in the grid. This also works for wrapped labels and right-to-left scripts.
function featurePrompt (scene) {
  const segmenter = window.Intl?.Segmenter && new window.Intl.Segmenter()
  const lines = Array.from(scene.querySelectorAll('.hero-line'), line => {
    const text = line.querySelector('bdi').dataset.feature
    const letters = segmenter
      ? Array.from(segmenter.segment(text), item => item.segment)
      : Array.from(text)
    return { line, letters, output: line.querySelector('bdi span') }
  })
  let index = 0
  let count = 0
  let timer

  function type () {
    if (count === lines[index].letters.length) {
      lines[index].line.classList.remove('current')
      index = (index + 1) % lines.length
      count = 0
    }
    const { line, output, letters } = lines[index]
    line.classList.add('current')
    output.textContent = letters.slice(0, ++count).join('')
    const delay = count === letters.length ? 2600 : Math.min(125, 1350 / letters.length)
    timer = window.setTimeout(type, delay)
  }

  return {
    play () {
      if (!timer) type()
    },
    pause () {
      window.clearTimeout(timer)
      timer = null
    },
    cancel () {
      this.pause()
      lines[index].line.classList.remove('current')
      lines[0].line.classList.add('current')
      lines[0].output.textContent = lines[0].letters.join('')
    }
  }
}

function animateScene (scene) {
  const tracks = [featurePrompt(scene)]
  function loop (selector, keyframes, duration) {
    tracks.push(scene.querySelector(selector).animate(keyframes, { duration, iterations: Infinity }))
  }

  loop('.city-windows', { opacity: [0.1, 1, 0.1] }, 5100)
  loop('.city-beacons', { opacity: [1, 0.3, 0.3, 1] }, 2200)
  loop('.city-train', {
    transform: ['translateX(min(-180px, 240px - 50vw))', 'translateX(max(796px, 476px + 50vw))']
  }, 16000)
  loop('.city-ripples', { transform: ['translateX(0)', 'translateX(178px)'] }, 24000)
  return tracks
}

function initScene (scene) {
  const button = scene.querySelector('.hero-toggle')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let playing = !reduced.matches
  let visible = true
  let tracks = []

  function update () {
    button.setAttribute('aria-pressed', String(playing))
    if (playing && visible && !document.hidden) {
      if (!tracks.length) tracks = animateScene(scene)
      tracks.forEach(track => track.play())
    } else {
      tracks.forEach(track => track.pause())
    }
  }

  button.hidden = false
  button.addEventListener('click', () => {
    playing = !playing
    update()
  })
  reduced.addEventListener('change', () => {
    tracks.forEach(track => track.cancel())
    tracks = []
    playing = !reduced.matches
    update()
  })
  document.addEventListener('visibilitychange', update)
  if (window.IntersectionObserver) {
    const observer = new window.IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(scene)
  }
  update()
}

const scene = document.querySelector('.hero-scene')
if (scene && scene.animate) initScene(scene)
