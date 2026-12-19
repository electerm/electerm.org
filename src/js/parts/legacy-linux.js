async function isArm64 () {
  const arm64 = /\b(?:aarch64|arm64)\b/i
  if (arm64.test(navigator.platform) || arm64.test(navigator.userAgent)) return true

  try {
    const hints = await navigator.userAgentData?.getHighEntropyValues?.(['architecture', 'bitness'])
    if (!hints) return false
    return arm64.test(hints.architecture) ||
      (hints.architecture === 'arm' && hints.bitness === '64')
  } catch {
    // Browsers can deny access to architecture hints.
    return false
  }
}

// Update the links themselves so About, keyboard navigation and new tabs agree.
const links = document.querySelectorAll('.platforms [data-arm64-legacy] a')
if (links.length) {
  isArm64().then(arm64 => {
    if (!arm64) return
    for (const link of links) {
      const url = new URL(link.href)
      url.searchParams.set('arch', 'arm64_legacy')
      link.href = url.href
    }
  })
}
