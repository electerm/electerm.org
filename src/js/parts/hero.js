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
    }
  }
}

function animateScene (scene) {
  const tracks = [featurePrompt(scene)]
  function loop (selector, keyframes, duration, delay = 0) {
    tracks.push(scene.querySelector(selector).animate(keyframes, { duration, delay, iterations: Infinity }))
  }

  loop('.city-windows', { opacity: [0.1, 1, 0.1] }, 5100)
  loop('.city-beacons', { opacity: [1, 0.3, 0.3, 1] }, 2200)
  // Start partway along the waterfront so the train is visible on load.
  loop('.city-train', {
    transform: ['translateX(min(-180px, 240px - 50vw))', 'translateX(max(796px, 476px + 50vw))']
  }, 16000, -5600)
  loop('.city-ripples', { transform: ['translateX(0)', 'translateX(178px)'] }, 24000)
  return tracks
}

function initScene (scene) {
  const button = scene.querySelector('.hero-toggle')
  let playing = true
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
